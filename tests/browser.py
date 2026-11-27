"""Exercise the actual local app through Chrome DevTools; no third-party JS dependencies.
Run a Chrome instance on port 9222 and serve.ts on port 8080 first.
"""
import base64
import json
import time
import urllib.request
from pathlib import Path
import websocket

page = json.load(urllib.request.urlopen('http://127.0.0.1:9222/json'))[0]
ws = websocket.create_connection(page['webSocketDebuggerUrl'], timeout=15)
sequence = 0

def command(method, params=None):
    global sequence
    sequence += 1
    ws.send(json.dumps({'id': sequence, 'method': method, 'params': params or {}}))
    while True:
        message = json.loads(ws.recv())
        if message.get('id') == sequence:
            if 'error' in message:
                raise RuntimeError(message['error'])
            return message.get('result', {})

def js(expression):
    result = command('Runtime.evaluate', {'expression': expression, 'returnByValue': True, 'awaitPromise': True})
    if 'exceptionDetails' in result:
        raise RuntimeError(result['exceptionDetails'])
    return result.get('result', {}).get('value')

def shot(name, width=1280, height=800):
    command('Emulation.setDeviceMetricsOverride', {'width': width, 'height': height, 'deviceScaleFactor': 1, 'mobile': width < 600})
    time.sleep(.3)
    result = command('Page.captureScreenshot', {'format': 'jpeg', 'quality': 86, 'captureBeyondViewport': False})
    Path('screenshots', name).write_bytes(base64.b64decode(result['data']))

command('Page.enable')
command('Runtime.enable')
command('Emulation.setDeviceMetricsOverride', {'width': 1280, 'height': 800, 'deviceScaleFactor': 1, 'mobile': False})
command('Page.navigate', {'url': 'http://127.0.0.1:8080/'})
for _ in range(50):
    if js("document.querySelectorAll('.deal-card').length > 0"):
        break
    time.sleep(.1)
else:
    raise RuntimeError('App did not render')
js("localStorage.clear(); location.reload()")
time.sleep(.5)
assert js('document.documentElement.scrollWidth <= innerWidth'), 'Desktop overflow'
count = js("document.querySelectorAll('.deal-card').length")
assert count >= 36, count
js("document.querySelector('#finder').scrollIntoView({behavior:'instant'})")
shot('1-finder.jpg')
js("document.querySelector('#retailer').value='Target';document.querySelector('#retailer').dispatchEvent(new Event('change'))")
assert js("document.querySelectorAll('.deal-card').length > 0 && [...document.querySelectorAll('.store-row > span:first-child')].every(e=>e.textContent==='Target')"), 'Retailer filter failed'
js("document.querySelector('#reset').click();document.querySelector('#sort').value='price';document.querySelector('#sort').dispatchEvent(new Event('change'))")
assert js("(()=>{const p=[...document.querySelectorAll('.deal-price')].map(e=>Number(e.textContent.replace(/[^0-9.]/g,'')));return p.every((v,i)=>!i||p[i-1]<=v)})()"), 'Price sorting failed'
js("document.querySelector('#reset').click()")
js("document.querySelector('#search').value='sony';document.querySelector('#search').dispatchEvent(new Event('input'))")
assert js("document.querySelectorAll('.deal-card').length > 0"), 'Search found no Sony deals'
assert js("[...document.querySelectorAll('.deal-card h3')].every(e=>e.textContent.toLowerCase().includes('sony'))"), 'Search leaked results'
js("document.querySelector('#reset').click();document.querySelector('[data-category=\"Headphones & audio\"]').click()")
assert js("document.querySelectorAll('.deal-card').length > 0")
assert js("[...document.querySelectorAll('.visual-category')].every(e=>e.textContent==='Headphones & audio')")
js("document.querySelectorAll('.save-button')[0].click();document.querySelectorAll('.save-button')[1].click()")
assert js("document.querySelector('#basket-count').textContent === '2'")
js("document.querySelector('#finder').scrollIntoView({behavior:'instant'});document.querySelector('#basket-open').click()")
assert js("document.querySelector('#basket').open")
assert js("document.querySelectorAll('.basket-item').length === 2")
expected = js("Promise.all([import('./data.js'),import('./catalog.js')]).then(([d,c])=>{const ids=JSON.parse(localStorage.getItem('pricecut-basket-v1'));return c.basketTotals(d.deals.filter(x=>ids.includes(x.id)))})")
actual = js("['total-list','total-price','total-saved'].map(id=>Number(document.getElementById(id).textContent.replace(/[^0-9.]/g,'')))")
assert actual == [expected['list'], expected['price'], expected['saved']], (actual, expected)
shot('2-filtered-basket.jpg')
js("document.querySelector('#basket-close').click();document.querySelector('#retailer').value='all';document.querySelector('#ceiling').value='300';document.querySelector('#ceiling').dispatchEvent(new Event('input'))")
assert js("[...document.querySelectorAll('.deal-price')].every(e=>Number(e.textContent.replace(/[^0-9.]/g,''))<=300)")
time.sleep(2.3)  # Let the real saved-item toast finish before the phone capture.
shot('3-mobile.jpg', 390, 844)
assert js('document.documentElement.scrollWidth <= innerWidth'), 'Mobile overflow'
js("document.querySelector('#reset').click();document.querySelector('#minimum').value='50';document.querySelector('#minimum').dispatchEvent(new Event('change'))")
assert js("[...document.querySelectorAll('.discount')].every(e=>parseInt(e.textContent.replace('−',''))>=50)")
js("document.querySelector('#lows').checked=true;document.querySelector('#lows').dispatchEvent(new Event('change'))")
assert js("[...document.querySelectorAll('.quality')].every(e=>e.textContent==='historical low')")
js("document.querySelector('#reset').click();document.querySelector('#search').value='unfindable-item-123';document.querySelector('#search').dispatchEvent(new Event('input'))")
assert js("!document.querySelector('#empty').hidden")
js("document.querySelector('#empty-reset').click();location.reload()")
time.sleep(.4)
assert js("document.querySelector('#basket-count').textContent==='2'"), 'Basket did not persist'
print(json.dumps({'catalog_count': count, 'basket_totals': expected, 'desktop_overflow': False, 'mobile_overflow': False, 'screenshots': sorted(str(p) for p in Path('screenshots').glob('*.jpg')), 'checks': 'search, category, max price, minimum discount, lows, empty state, saved persistence'}, indent=2))
ws.close()

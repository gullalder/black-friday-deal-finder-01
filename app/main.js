import { deals, catalogInfo } from './data.js';
import { filterDeals, discount, money, validateDeals, basketTotals } from './catalog.js';
import { dealCard, topCard, basketItems, totalsView, escapeHTML } from './views.js';
validateDeals(deals);
const $ = selector => document.querySelector(selector);
const storageKey = 'pricecut-basket-v1';
const knownIds = new Set(deals.map(deal => deal.id));
let storedIds = [];
try { const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(parsed)) storedIds = parsed; } catch { /* A blocked or corrupt store must not prevent shopping. */ }
const saved = new Set(storedIds.filter(id => knownIds.has(id)));
const filters = { query: '', category: 'all', retailer: 'all', ceiling: 3000, minimum: 0, sort: 'discount', lows: false, savedOnly: false };
let toastTimer;
let lastBasketFocus;
function notify(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2200);
}
function renderCategories() {
  const categories = ['all', ...new Set(deals.map(deal => deal.category))];
  $('#categories').innerHTML = categories.map(category => `<button class="category ${filters.category === category ? 'active' : ''}" data-category="${escapeHTML(category)}" aria-pressed="${filters.category === category}">${escapeHTML(category === 'all' ? 'All deals' : category)}<small>${category === 'all' ? deals.length : deals.filter(deal => deal.category === category).length}</small></button>`).join('');
}
function renderResults() {
  const visible = filterDeals(deals, filters, saved);
  $('#deals').innerHTML = visible.map(deal => dealCard(deal, saved.has(deal.id))).join('');
  $('#result-count').innerHTML = `<strong>${visible.length} ${visible.length === 1 ? 'deal' : 'deals'}</strong> of ${deals.length} ${filters.category !== 'all' ? '· ' + escapeHTML(filters.category) : '· Less noise, more value'}`;
  $('#empty').hidden = visible.length > 0;
}
function selectedDeals() { return deals.filter(deal => saved.has(deal.id)); }
function renderBasket() {
  const selected = selectedDeals();
  $('#basket-count').textContent = selected.length;
  $('#basket-items').innerHTML = basketItems(selected);
  $('#basket-totals').innerHTML = totalsView(selected);
  $('#basket-clear').disabled = selected.length === 0;
  $('#copy-list').disabled = selected.length === 0;
}
function toggleSave(id) {
  const deal = deals.find(item => item.id === id);
  if (!deal) return;
  const wasSaved = saved.has(id);
  wasSaved ? saved.delete(id) : saved.add(id);
  try { localStorage.setItem(storageKey, JSON.stringify([...saved].sort((a, b) => a - b))); } catch { notify('Saved for this visit. Device storage is unavailable.'); }
  const focused = document.activeElement;
  const focusOnCard = focused?.matches('.save-button');
  renderResults();
  renderBasket();
  if (focusOnCard) document.querySelector(`[data-save="${id}"]`)?.focus({ preventScroll: true });
  else if ($('#basket').open) $('#basket-items .remove')?.focus({ preventScroll: true });
  notify(`${wasSaved ? 'Removed from' : 'Added to'} your basket: ${deal.name}`);
}
function resetFilters() {
  Object.assign(filters, { query: '', category: 'all', retailer: 'all', ceiling: 3000, minimum: 0, sort: 'discount', lows: false, savedOnly: false });
  $('#search').value = '';
  $('#retailer').value = 'all';
  $('#ceiling').value = 3000;
  $('#minimum').value = '0';
  $('#sort').value = 'discount';
  $('#lows').checked = false;
  $('#saved-only').checked = false;
  renderCategories();
  renderResults();
}
$('#catalog-count').textContent = `${deals.length} deals · ${new Set(deals.map(deal => deal.retailer)).size} retailers`;
$('#data-notice').textContent = catalogInfo.notice;
$('#method-copy').textContent = catalogInfo.methodology;
$('#top-deals').innerHTML = [...deals].sort((a, b) => discount(b) - discount(a) || a.id - b.id).slice(0, 3).map(topCard).join('');
for (const retailer of [...new Set(deals.map(deal => deal.retailer))].sort()) {
  const option = document.createElement('option');
  option.value = retailer;
  option.textContent = retailer;
  $('#retailer').append(option);
}
$('#search').addEventListener('input', event => { filters.query = event.target.value; renderResults(); });
$('#categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  filters.category = button.dataset.category;
  renderCategories(); renderResults();
  [...$('#categories').children].find(item => item.dataset.category === filters.category)?.focus({ preventScroll: true });
});
for (const [id, field] of [['retailer', 'retailer'], ['sort', 'sort'], ['minimum', 'minimum'], ['ceiling', 'ceiling'], ['lows', 'lows'], ['saved-only', 'savedOnly']]) {
  $('#' + id).addEventListener(id === 'ceiling' ? 'input' : 'change', event => {
    const target = event.target;
    filters[field] = target.type === 'checkbox' ? target.checked : ['minimum', 'ceiling'].includes(field) ? (target.value === '' ? Infinity : Math.max(0, Number(target.value))) : target.value;
    renderResults();
  });
}
$('#reset').addEventListener('click', resetFilters);
$('#empty-reset').addEventListener('click', resetFilters);
document.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) toggleSave(Number(saveButton.dataset.save));
  const jump = event.target.closest('[data-jump]');
  if (jump) {
    resetFilters();
    const card = $('#deal-' + jump.dataset.jump);
    card?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
    card?.querySelector('.save-button')?.focus({ preventScroll: true });
  }
});
$('#basket-open').addEventListener('click', () => { lastBasketFocus = document.activeElement; renderBasket(); $('#basket').showModal(); });
$('#basket-close').addEventListener('click', () => $('#basket').close());
$('#basket').addEventListener('close', () => { $('#copy-status').textContent = ''; lastBasketFocus?.focus({ preventScroll: true }); });
$('#basket').addEventListener('click', event => {
  const rect = $('#basket').getBoundingClientRect();
  if (event.target === $('#basket') && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) $('#basket').close();
});
$('#basket-clear').addEventListener('click', () => {
  saved.clear();
  try { localStorage.setItem(storageKey, '[]'); } catch { /* Memory state still works. */ }
  renderResults(); renderBasket(); $('#basket-close').focus(); notify('Your basket is cleared.');
});
$('#copy-list').addEventListener('click', async () => {
  const items = selectedDeals();
  const total = basketTotals(items);
  const text = `Pricecut shopping shortlist\n${items.map(deal => `${deal.name} — ${deal.retailer}: ${money(deal.price)} (list ${money(deal.list)})\n${deal.url}`).join('\n\n')}\n\nList total: ${money(total.list)}\nBasket: ${money(total.price)}\nSaved: ${money(total.saved)}\n${catalogInfo.notice}\nConfirm live prices; excludes tax and shipping.`;
  try { await navigator.clipboard.writeText(text); $('#copy-status').textContent = 'Shopping list copied.'; }
  catch { $('#copy-status').textContent = 'Clipboard unavailable. Your saved list remains here on this device.'; }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && !$('#basket').open) { event.preventDefault(); $('#search').focus(); }
});
renderCategories(); renderResults(); renderBasket();

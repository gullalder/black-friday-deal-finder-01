import { money, discount, saving, basketTotals } from './catalog.js';
import { productArt } from './art.js';
export const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
export function dealCard(deal, saved) {
  const e = escapeHTML;
  return `<article class="deal-card" id="deal-${deal.id}"><div class="card-visual">${productArt(deal.category)}<span class="visual-category">${e(deal.category)}</span><span class="discount">−${discount(deal)}%</span><button class="save-button" data-save="${deal.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove' : 'Save'} ${e(deal.name)}">${saved ? '✓' : '+'}</button></div><div class="card-body"><div class="store-row"><span>${e(deal.retailer)}</span><span class="quality ${deal.quality === 'decent' ? 'decent' : ''}">${e(deal.quality)}</span></div><h3>${e(deal.name)}</h3><div class="price-row"><strong class="deal-price">${money(deal.price)}</strong><del class="list-price">${money(deal.list)}</del><span class="save-value">Save ${money(saving(deal) / 100)}</span></div><p class="why">${e(deal.note)}</p><div class="evidence">${e(deal.evidence)}<br>${deal.source ? `<a href="${e(deal.source)}" target="_blank" rel="noopener noreferrer">${e(deal.sourceName)}</a> · ` : ''}${e(deal.checkedLabel)}</div><div class="card-bottom"><a class="retailer-link" href="${e(deal.url)}" target="_blank" rel="noopener noreferrer">${e(deal.linkLabel || 'View at ' + deal.retailer)} ↗</a><span class="condition">${e(deal.condition || 'Check stock & delivery')}</span></div></div></article>`;
}
export function topCard(deal) {
  return `<button class="top-card" data-jump="${deal.id}" aria-label="Find ${escapeHTML(deal.name)}"><span class="top-percent">${discount(deal)}%<small>OFF</small></span><div><p>${escapeHTML(deal.name)}</p><p class="top-store">${escapeHTML(deal.retailer)} · <strong>${money(deal.price)}</strong> <del>${money(deal.list)}</del></p></div><span class="arrow">↗</span></button>`;
}
export function basketItems(deals) {
  return deals.length ? deals.map(deal => `<div class="basket-item"><div><h3>${escapeHTML(deal.name)}</h3><p>${escapeHTML(deal.retailer)} · ${discount(deal)}% off · save ${money(saving(deal) / 100)}</p></div><strong>${money(deal.price)}<del>${money(deal.list)}</del></strong><button class="remove" data-save="${deal.id}" aria-label="Remove ${escapeHTML(deal.name)}">✕</button></div>`).join('') : '<div class="empty"><h3>Make room for a good buy.</h3><p>Tap + on any deal to start your shortlist.</p></div>';
}
export function totalsView(deals) {
  const total = basketTotals(deals);
  return `<div class="totals"><div><span>List price total</span><del id="total-list">${money(total.list)}</del></div><div class="total-deal"><span>Your basket <small>(${deals.length} items)</small></span><strong id="total-price">${money(total.price)}</strong></div><div class="total-saved"><span>You save</span><span id="total-saved">${money(total.saved)}</span></div></div>`;
}

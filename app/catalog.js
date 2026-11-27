// All monetary calculations operate in cents. Rounded percentages are display values.
export const cents = value => Math.round(value * 100);
export const money = value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 }).format(value);
export const discount = deal => Math.round((cents(deal.list) - cents(deal.price)) / cents(deal.list) * 100);
export const saving = deal => cents(deal.list) - cents(deal.price);
export function filterDeals(deals, filters, saved) {
  const query = filters.query.toLowerCase().trim();
  return deals.filter(deal => (!query || `${deal.name} ${deal.retailer} ${deal.category} ${deal.note}`.toLowerCase().includes(query))
    && (filters.category === 'all' || deal.category === filters.category)
    && (filters.retailer === 'all' || deal.retailer === filters.retailer)
    && cents(deal.price) <= cents(filters.ceiling)
    && discount(deal) >= filters.minimum
    && (!filters.lows || deal.quality === 'historical low')
    && (!filters.savedOnly || saved.has(deal.id)))
    .sort((a, b) => {
      const compare = filters.sort === 'price' ? cents(a.price) - cents(b.price)
        : filters.sort === 'price-desc' ? cents(b.price) - cents(a.price)
        : filters.sort === 'saving' ? saving(b) - saving(a) : discount(b) - discount(a);
      return compare || a.id - b.id;
    });
}
export function basketTotals(deals) {
  const list = deals.reduce((total, deal) => total + cents(deal.list), 0);
  const price = deals.reduce((total, deal) => total + cents(deal.price), 0);
  return { list: list / 100, price: price / 100, saved: (list - price) / 100 };
}
export function validateDeals(deals) {
  const ids = new Set();
  for (const deal of deals) {
    if (ids.has(deal.id) || !Number.isInteger(deal.id)) throw new Error('Duplicate or invalid deal ID');
    ids.add(deal.id);
    if (!deal.name || !deal.retailer || !deal.category || !deal.note || !(deal.price > 0 && deal.list > deal.price)) throw new Error(`Invalid deal ${deal.id}`);
    if (!['historical low', 'strong', 'decent'].includes(deal.quality)) throw new Error(`Unknown quality for ${deal.id}`);
  }
}

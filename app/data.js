// Curated planning estimates, not observed retailer offers. Links are retailer homepages.
export const catalogInfo = {
  notice: 'Curated for Black Friday 2026 · Planning prices, not live-verified offers. Confirm the live price at the retailer. Historical-low labels are illustrative, not verified records.',
  methodology: 'Prices were curated for Black Friday 2026 as plausible shopping estimates. They were not read from live retailer listings. Reference prices and quality labels are editorial scenarios, not verified sale or price-history claims. Retailer links go to known homepages: search the exact model there and confirm the live price, stock, and terms before buying. No product URLs or source citations have been invented.'
};
const stores = {
  'Best Buy': 'https://www.bestbuy.com/',
  'Amazon': 'https://www.amazon.com/',
  'Walmart': 'https://www.walmart.com/',
  'Target': 'https://www.target.com/',
  'Apple': 'https://www.apple.com/',
  'Samsung': 'https://www.samsung.com/us/'
};
// name, retailer, category, reference USD, curated USD, illustrative quality, shopping note
const rows = [
  ['Sony WH-1000XM5', 'Best Buy', 'Headphones & audio', 399.99, 249.99, 'strong', 'Over-ear noise cancellation for travel and focused work.'],
  ['Bose QuietComfort Ultra headphones', 'Amazon', 'Headphones & audio', 429, 279, 'historical low', 'Comfort-focused over-ear headphones; compare the exact generation.'],
  ['Apple AirPods Pro 2', 'Walmart', 'Headphones & audio', 249, 149, 'strong', 'USB-C charging case; confirm model and seller.'],
  ['Sony WF-1000XM5 earbuds', 'Target', 'Headphones & audio', 299.99, 179.99, 'strong', 'Compact noise-cancelling earbuds with several fit options.'],
  ['JBL Flip 6 speaker', 'Amazon', 'Headphones & audio', 129.95, 69.95, 'historical low', 'Portable waterproof audio; check available colors.'],
  ['Beats Solo 4', 'Target', 'Headphones & audio', 199.99, 79.99, 'historical low', 'Lightweight on-ear design; fit differs from over-ear models.'],
  ['Samsung 55-inch S90D OLED', 'Samsung', 'TVs & home theatre', 1999.99, 999.99, 'strong', 'OLED contrast for movie nights; verify panel size and SKU.'],
  ['LG 65-inch C4 OLED', 'Best Buy', 'TVs & home theatre', 2699.99, 1299.99, 'strong', 'Large OLED display; delivery and installation may cost extra.'],
  ['TCL 55-inch Q6 QLED', 'Walmart', 'TVs & home theatre', 449.99, 249.99, 'decent', 'Budget-friendly living-room display; compare refresh rates.'],
  ['Roku Streaming Stick 4K', 'Target', 'TVs & home theatre', 49.99, 24.99, 'strong', 'Small HDMI streamer; subscriptions sold separately.'],
  ['Samsung HW-Q600C soundbar', 'Amazon', 'TVs & home theatre', 599.99, 249.99, 'historical low', 'Soundbar and subwoofer; check included connections.'],
  ['Apple MacBook Air M3 13-inch', 'Best Buy', 'Laptops & tablets', 1099, 749, 'strong', 'Portable laptop; confirm memory, storage, and condition.'],
  ['Apple iPad 10th generation 64GB', 'Target', 'Laptops & tablets', 349, 249, 'decent', 'Everyday tablet; keyboard and stylus are extra.'],
  ['Samsung Galaxy Tab S9 FE', 'Samsung', 'Laptops & tablets', 449.99, 279.99, 'strong', 'Tablet with pen support; confirm storage and Wi-Fi version.'],
  ['Lenovo IdeaPad Slim 3', 'Walmart', 'Laptops & tablets', 599, 329, 'strong', 'Everyday notebook; processor configurations vary.'],
  ['Amazon Fire HD 10 32GB', 'Amazon', 'Laptops & tablets', 139.99, 69.99, 'historical low', 'Media tablet; check lock-screen ads and app compatibility.'],
  ['Samsung Galaxy S24 unlocked', 'Samsung', 'Phones', 799.99, 549.99, 'strong', 'Unlocked handset estimate without trade-in or activation.'],
  ['Google Pixel 8a unlocked', 'Best Buy', 'Phones', 499, 349, 'strong', 'Compact Android phone; confirm carrier compatibility.'],
  ['Motorola Moto G Power 2024', 'Walmart', 'Phones', 299.99, 149.99, 'historical low', 'Budget handset; distinguish unlocked from prepaid models.'],
  ['Xbox Series S 512GB', 'Target', 'Gaming', 299.99, 229.99, 'decent', 'Digital console; no disc drive and limited internal storage.'],
  ['Sony DualSense controller', 'Best Buy', 'Gaming', 74.99, 49.99, 'strong', 'PS5 controller; color and bundle pricing can differ.'],
  ['Logitech G502 HERO mouse', 'Amazon', 'Gaming', 79.99, 29.99, 'historical low', 'Wired gaming mouse with adjustable weights.'],
  ['Razer BlackWidow V3 keyboard', 'Walmart', 'Gaming', 139.99, 59.99, 'strong', 'Mechanical keyboard; check switch and layout choice.'],
  ['Nintendo Switch Pro Controller', 'Target', 'Gaming', 69.99, 49.99, 'decent', 'Original Switch accessory; verify console compatibility.'],
  ['Amazon Echo Dot 5th generation', 'Amazon', 'Smart home', 49.99, 22.99, 'historical low', 'Compact smart speaker; account needed for voice features.'],
  ['Google Nest Mini', 'Target', 'Smart home', 49.99, 24.99, 'strong', 'Small smart speaker; check ecosystem compatibility.'],
  ['TP-Link Kasa smart plug four-pack', 'Amazon', 'Smart home', 39.99, 19.99, 'strong', 'Wi-Fi outlets; check network and electrical requirements.'],
  ['Ring Video Doorbell wired', 'Best Buy', 'Smart home', 64.99, 34.99, 'strong', 'Existing wiring required; cloud recording may need a plan.'],
  ['Ninja AF101 air fryer', 'Walmart', 'Kitchen & appliances', 129.99, 69.99, 'strong', 'Compact basket air fryer; check usable capacity.'],
  ['KitchenAid Artisan 5-quart mixer', 'Target', 'Kitchen & appliances', 449.99, 279.99, 'strong', 'Tilt-head mixer; attachments and colors affect price.'],
  ['Instant Pot Duo 6-quart', 'Amazon', 'Kitchen & appliances', 99.99, 59.99, 'decent', 'Multi-cooker; compare included accessories and capacity.'],
  ['Dyson V8 cordless vacuum', 'Walmart', 'Kitchen & appliances', 469.99, 249.99, 'strong', 'Cordless cleaning; compare tool bundles and warranty.'],
  ['Keurig K-Mini coffee maker', 'Target', 'Kitchen & appliances', 99.99, 49.99, 'historical low', 'Single-cup brewer for small counters; pods are extra.'],
  ['Apple Watch SE 2 GPS 40mm', 'Apple', 'Wearables', 249, 199, 'decent', 'Entry watch estimate; requires a compatible iPhone.'],
  ['Samsung Galaxy Watch6 40mm', 'Samsung', 'Wearables', 299.99, 149.99, 'strong', 'Android smartwatch; some features require a Galaxy phone.'],
  ['Fitbit Charge 6', 'Best Buy', 'Wearables', 159.95, 99.95, 'strong', 'Fitness band; optional subscription features cost extra.'],
  ['Garmin Forerunner 165', 'Amazon', 'Wearables', 249.99, 199.99, 'decent', 'Running watch; music edition is a separate model.'],
  ['Anker Soundcore Space A40', 'Amazon', 'Headphones & audio', 99.99, 44.99, 'historical low', 'Compact earbuds; compare warranty and seller before purchase.']
];
export const deals = rows.map(([name, retailer, category, list, price, quality, note], index) => ({
  id: index + 1, name, retailer, category, list, price, quality, note,
  url: stores[retailer], linkLabel: `Search at ${retailer}`,
  evidence: quality === 'historical low' ? 'Illustrative low-price scenario · no verified history' : 'Editorial price scenario · no live source check',
  checkedLabel: 'Curated Nov 28, 2026 · not price-checked',
  condition: 'Planning estimate only'
}));

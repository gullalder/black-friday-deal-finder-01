// Original schematic product illustrations, drawn locally with SVG. Not product photos.
const paths = {
  'TVs & home theatre': '<rect x="17" y="15" width="126" height="68" rx="4" fill="#313b2b"/><rect x="22" y="20" width="116" height="57" rx="1" fill="#68795c"/><path d="M23 74L65 28l35 28 23-21 15 39" fill="#9caa87"/><path d="M63 90h34M80 83v7"/>',
  'Laptops & tablets': '<path d="M33 18h94v59H33z" fill="#36412f"/><path d="M38 23h84v49H38z" fill="#8d9e7b"/><path d="M38 68l48-45h36v49H38" fill="#acba98"/><path d="M33 77L14 89h132l-19-12z" fill="#b3baa7"/><path d="M67 82h26" stroke="#65735b"/>',
  'Phones': '<rect x="57" y="7" width="47" height="88" rx="9" fill="#b5bea7"/><rect x="61" y="11" width="39" height="80" rx="6" fill="#5a6d49"/><path d="M62 72l38-45v49L85 91H62" fill="#8c9e73"/><path d="M75 16h12" stroke="#20271c" stroke-width="4"/>',
  'Headphones & audio': '<path d="M45 59V44a35 35 0 0 1 70 0v15" fill="none" stroke="#aebba1" stroke-width="10"/><rect x="37" y="48" width="20" height="39" rx="8" fill="#79896a"/><rect x="103" y="48" width="20" height="39" rx="8" fill="#79896a"/><path d="M46 56v22M114 56v22" stroke="#c6d0bb"/>',
  'Gaming': '<path d="M52 31h56c15 0 25 42 18 52-9 12-25-13-30-13H64c-5 0-21 25-30 13-7-10 3-52 18-52z" fill="#a8b69c"/><path d="M49 47v18M40 56h18" stroke="#283424" stroke-width="5"/><circle cx="107" cy="49" r="4" fill="#394f2e"/><circle cx="116" cy="59" r="4" fill="#394f2e"/><circle cx="71" cy="65" r="7" fill="#536647"/><circle cx="91" cy="65" r="7" fill="#536647"/>',
  'Smart home': '<ellipse cx="80" cy="78" rx="35" ry="12" fill="#3d4d34"/><path d="M45 37a35 15 0 0 1 70 0v40a35 12 0 0 1-70 0z" fill="#8c9c7c"/><ellipse cx="80" cy="37" rx="35" ry="13" fill="#c1ccb5"/><path d="M69 37h22M80 30v14" stroke="#4f6342"/><path d="M55 56h50M55 63h50M55 70h50" stroke="#6a7d5b"/>',
  'Kitchen & appliances': '<rect x="42" y="17" width="76" height="75" rx="14" fill="#8b9c7b"/><path d="M44 48h72v28a13 13 0 0 1-13 13H57a13 13 0 0 1-13-13z" fill="#4d6040"/><rect x="72" y="51" width="16" height="26" rx="5" fill="#c1cdb5"/><circle cx="68" cy="33" r="5" fill="#293a21"/><path d="M86 33h13" stroke="#d2e0bf"/>',
  'Wearables': '<path d="M65 4h30l4 29H61zM61 70h38l-4 28H65z" fill="#758b61"/><rect x="54" y="25" width="52" height="51" rx="14" fill="#b3c0a4"/><rect x="59" y="30" width="42" height="41" rx="10" fill="#283724"/><circle cx="80" cy="50" r="14" fill="none" stroke="#c3df8d" stroke-width="3"/><path d="M80 40v11l7 5" stroke="#c3df8d"/>',
};
export function productArt(category) {
  return `<svg class="product-drawing" viewBox="0 0 160 105" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[category] || paths['Smart home']}</svg>`;
}

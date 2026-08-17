// Full menu — transcribed from polsenilsen.no/menu/
const MENU = [
  {
    category: 'Kebab',
    items: [
      { name: 'Kebab i pitabrød, liten', price: '130,-', allergens: '2,4,6,10' },
      { name: 'Kebab i pitabrød, stor', price: '150,-', allergens: '2,4,6,10' },
      { name: 'Kyllingkebab i pitabrød, liten', price: '135,-', allergens: '2,4,6,10' },
      { name: 'Kyllingkebab i pitabrød, stor', price: '155,-', allergens: '2,4,6,10' },
      { name: 'Døner i pita', price: '155,-', allergens: '2,4,6,10' },
      { name: 'Døner rull', price: '170,-', allergens: '2,4,6,10' },
      { name: 'Kebab rull', price: '160,-', allergens: '2,4,6,10' },
      { name: 'Kylling rull', price: '165,-', allergens: '2,4,6,10' },
      { name: 'Falafel rull', price: '145,-', allergens: '2,4,6,10' },
      { name: 'Kebabtallerken', price: '180,-', allergens: '2,4,6,10' },
      { name: 'Kyllingkebabtallerken', price: '185,-', allergens: '2,4,6,10' },
    ],
  },
  {
    category: 'Pølse',
    items: [
      { name: 'Langwiener i brød/lompe', price: '43,-', allergens: '4,6' },
      { name: 'Grillpølse i brød/lompe', price: '43,-', allergens: '4,6' },
      { name: 'Bacon pølse med brød', price: '57,-', allergens: '4,6' },
      { name: 'Spesial – 1/2 stappe, 1/2 rekesalat', price: '100,-', allergens: '2,6,10,12' },
      { name: 'Chips m/ pølse', price: 'L 76,- / S 89,-', allergens: '6' },
      { name: 'Potetmos m/ pølse', price: 'L 76,- / S 89,-', allergens: '6' },
    ],
  },
  {
    category: 'Småretter',
    items: [
      { name: 'Pommes frites', price: 'L 53,- / S 69,-', allergens: 'Alle' },
      { name: 'Potetmos, liten', price: 'L 59,- / S 73,-', allergens: '' },
      { name: 'Wienertoast', price: '48,-', allergens: '4,6' },
      { name: 'Fish & chips', price: '125,-', allergens: '2,4,6,10' },
      { name: 'Salat – velg mellom ost, skinke, kylling eller kebab', price: '140,-', allergens: '' },
      { name: 'Pitabrød – ost og skinke, eller salat', price: '92,-', allergens: '' },
      { name: 'Pitabrød i salat/chips', price: '72,-', allergens: '' },
    ],
  },
  {
    category: 'Hamburger',
    note: 'Størrelser: 100 g / 160 g / 255 g',
    items: [
      { name: 'Hamburger', price: '105,- / 125,- / 155,-', allergens: '2,4,6,10,11' },
      { name: 'Cheeseburger', price: '115,- / 140,- / 170,-', allergens: '2,4,6,10,11' },
      { name: 'Hawaiburger (m/ananas)', price: '110,- / 130,- / 160,-', allergens: '2,4,6,10,11' },
      { name: 'Hawaicheeseburger', price: '120,- / 145,- / 175,-', allergens: '2,4,6,10,11' },
      { name: 'Baconburger', price: '115,- / 135,- / 165,-', allergens: '2,4,6,10,11' },
      { name: 'Bacon & cheeseburger', price: '125,- / 150,- / 180,-', allergens: '2,4,6,10,11' },
      { name: 'Spesialburger', price: '125,- / 155,- / 185,-', allergens: '2,4,6,10,11' },
      { name: 'Dobbelt burger', price: '165,- / 185,- / 215,-', allergens: '2,4,6,10,11' },
      { name: 'Dobbeltcheese burger', price: '170,- / 200,- / 230,-', allergens: '2,4,6,10,11' },
      { name: 'Dobbelcheese & bacon burger', price: '180,- / 220,- / 250,-', allergens: '2,4,6,10,11' },
      { name: 'Kyllingburger 130 g', price: '130,- (m/ost 140,-)', allergens: '2,4,6,10,11' },
      { name: 'Løvstekburger', price: '130,- (m/ost 140,-)', allergens: '2,10,11,13,14' },
      { name: 'Falafelburger 90 g', price: '125,-', allergens: '2,4,10,11,13' },
      { name: 'Barnemeny inkl. kuli', price: '120,-', allergens: '' },
    ],
  },
  {
    category: 'Tallerkenmeny',
    note: 'Uten drikke. Størrelser der aktuelt: 100 g / 160 g / 255 g',
    items: [
      { name: 'Hamburgertallerken', price: '157,- / 172,- / 192,-', allergens: '2,4,10,11' },
      { name: 'Cheeseburgertallerken', price: '162,- / 177,- / 197,-', allergens: '2,4,6,10,11' },
      { name: 'Bacon & cheeseburgertallerken', price: '172,- / 187,- / 207,-', allergens: '2,4,6,10,11' },
      { name: 'Kebabtallerken', price: '180,-', allergens: '2,4,6,10' },
      { name: 'Kyllingkebabtallerken', price: '185,-', allergens: '2,4,6,10' },
      { name: 'Løvstektallerken', price: '177,-', allergens: '2,6,10,13' },
      { name: 'Biffsnadertallerken', price: '202,-', allergens: '2,6,10,13' },
      { name: 'Kyllingtallerken', price: '187,-', allergens: '2,10' },
      { name: 'Kyllingburgertallerken', price: '177,-', allergens: '2,4,6,10,11' },
      { name: 'Kyllingnuggets tallerken, 6 stk', price: '177,-', allergens: '2,6,10,14' },
      { name: 'Pølsetallerken (2 pølser)', price: '157,-', allergens: '6' },
      { name: 'Pølsebiter tallerken', price: '157,-', allergens: '6' },
      { name: 'Løvstekburger tallerken', price: '177,- (m/ost 187,-)', allergens: '2,4,10,11,13' },
    ],
  },
];

(function renderMenu() {
  const root = document.getElementById('menuRoot');
  if (!root) return;
  root.innerHTML = MENU.map((cat) => `
    <div class="menu-category reveal">
      <h2>${cat.category}</h2>
      ${cat.note ? `<p class="menu-item-allergens" style="margin-bottom:14px;">${cat.note}</p>` : ''}
      ${cat.items.map((item) => `
        <div class="menu-item">
          <div>
            <div class="menu-item-name">${item.name}</div>
            ${item.allergens ? `<div class="menu-item-allergens">Allergener: ${item.allergens}</div>` : ''}
          </div>
          <div class="menu-item-price">${item.price}</div>
        </div>
      `).join('')}
    </div>
  `).join('');
})();

import { daysSince, SELL_SOON_DAYS } from './utils';


export const OCCASIONS = {
  birthday: ['pink', 'yellow', 'orange'],
  anniversary: ['red', 'pink'],
  'thank you': ['yellow', 'pink', 'white'],
  sympathy: ['white', 'purple'],
  'just because': [],
};


const NAMES = {
  red: 'crimson romance',
  pink: 'blush garden',
  white: 'quiet morning',
  yellow: 'sunny day',
  orange: 'golden hour',
  purple: 'lavender dusk',
  green: 'meadow walk',
};

export function recommend(flowers, { colors, budget }) {
  const pool = flowers
    .filter((f) => f.quantity > 0 && (colors.length === 0 || colors.includes(f.color)))
    .sort((a, b) => a.arrivedAt.localeCompare(b.arrivedAt));

  const results = [];
  const seen = new Set();

  for (const start of pool.slice(0, 3)) {
    const order = [start, ...pool.filter((p) => p.id !== start.id)];
    const items = [];
    let total = 0;

    for (const f of order) {
      if (items.length === 3) break;
      const affordable = Math.floor((budget - total) / f.pricePerStem);
      const count = Math.min(f.quantity, affordable, 6);
      if (count > 0) {
        items.push({
          id: f.id,
          name: f.name,
          color: f.color,
          imageUrl: f.imageUrl || null,
          pricePerStem: f.pricePerStem,
          count,
          sellSoon: daysSince(f.arrivedAt) >= SELL_SOON_DAYS,
        });
        total += count * f.pricePerStem;
      }
    }

    const key = items.map((i) => `${i.id}:${i.count}`).join(',');
    if (items.length > 0 && !seen.has(key)) {
      seen.add(key);
      results.push({
        name: NAMES[items[0].color] || 'garden mix',
        items,
        total: Math.round(total * 100) / 100,
      });
    }
  }

  return results;
}


const CATALOG = {
  red: ['rose', 'ranunculus', 'carnation', 'anemone'],
  pink: ['peony', 'ranunculus', 'sweet pea', 'carnation'],
  white: ['hydrangea', 'lily', "baby's breath", 'anemone'],
  yellow: ['sunflower', 'tulip', 'daffodil', 'solidago'],
  orange: ['ranunculus', 'marigold', 'gerbera'],
  purple: ['lisianthus', 'iris', 'lavender'],
  green: ['eucalyptus', 'hypericum'],
};

export const LOW_STOCK = 10;

export function restockIdeas(flowers, colors) {
  return colors
    .map((color) => {
      const sameColor = flowers.filter((f) => f.color === color);
      const stems = sameColor.reduce((sum, f) => sum + f.quantity, 0);
      if (stems >= LOW_STOCK) return null;

      const have = sameColor.map((f) => f.name);
      const ideas = (CATALOG[color] || []).filter((n) => !have.includes(n)).slice(0, 3);
      return ideas.length > 0 ? { color, stems, ideas } : null;
    })
    .filter(Boolean);
}
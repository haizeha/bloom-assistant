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

const MAX_PER_FLOWER = 6;


function combinations(arr, k) {
  if (k === 0) return [[]];
  if (arr.length < k) return [];
  const [first, ...rest] = arr;
  return [
    ...combinations(rest, k - 1).map((c) => [first, ...c]),
    ...combinations(rest, k),
  ];
}


function buildArrangement(group, budget) {
  const counts = group.map(() => 0);
  let total = 0;
  let added = true;

  while (added) {
    added = false;
    group.forEach((f, i) => {
      const limit = Math.min(f.quantity, MAX_PER_FLOWER);
      if (counts[i] < limit && total + f.pricePerStem <= budget) {
        counts[i] += 1;
        total += f.pricePerStem;
        added = true;
      }
    });
  }


  if (counts.some((c) => c === 0)) return null;

  const items = group.map((f, i) => ({
    id: f.id,
    name: f.name,
    color: f.color,
    imageUrl: f.imageUrl || null,
    pricePerStem: f.pricePerStem,
    count: counts[i],
    sellSoon: daysSince(f.arrivedAt) >= SELL_SOON_DAYS,
  }));

  
  const main = items.reduce((a, b) => (b.count > a.count ? b : a));

  return {
    name: NAMES[main.color] || 'garden mix',
    items,
    total: Math.round(total * 100) / 100,
  };
}

export function recommend(flowers, { colors, budget }) {

  const pool = flowers
    .filter((f) => f.quantity > 0 && (colors.length === 0 || colors.includes(f.color)))
    .sort((a, b) => a.arrivedAt.localeCompare(b.arrivedAt))
    .slice(0, 6);

  const sizes = pool.length === 1 ? [1] : [3, 2];

  const candidates = sizes
    .flatMap((k) => combinations(pool, k))
    .map((group) => buildArrangement(group, budget))
    .filter(Boolean);

  candidates.sort((a, b) => {
    const agingA = a.items.filter((i) => i.sellSoon).reduce((s, i) => s + i.count, 0);
    const agingB = b.items.filter((i) => i.sellSoon).reduce((s, i) => s + i.count, 0);
    if (agingB !== agingA) return agingB - agingA;
    return b.total - a.total;
  });

  const seen = new Set();
  const results = [];
  for (const arr of candidates) {
    const key = arr.items.map((i) => `${i.id}:${i.count}`).sort().join(',');
    if (!seen.has(key)) {
      seen.add(key);
      results.push(arr);
    }
    if (results.length === 3) break;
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
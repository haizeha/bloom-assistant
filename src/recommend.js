import { daysSince, SELL_SOON_DAYS } from './utils';

// occasion별 기본 색
export const OCCASIONS = {
  birthday: ['pink', 'yellow', 'orange'],
  anniversary: ['red', 'pink'],
  'thank you': ['yellow', 'pink', 'white'],
  sympathy: ['white', 'purple'],
  'just because': [], // 빈 배열 = 모든 색
};

// 메인 색에 따라 조합 이름 붙이기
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
  // 1. 재고 있음 + 색 조건 → 오래된 순 정렬
  const pool = flowers
    .filter((f) => f.quantity > 0 && (colors.length === 0 || colors.includes(f.color)))
    .sort((a, b) => a.arrivedAt.localeCompare(b.arrivedAt));

  const results = [];
  const seen = new Set();

  // 2. 시작 꽃을 바꿔가며 조합 최대 3개
  for (const start of pool.slice(0, 3)) {
    const order = [start, ...pool.filter((p) => p.id !== start.id)];
    const items = [];
    let total = 0;

    for (const f of order) {
      if (items.length === 3) break; // 한 조합에 꽃 종류는 최대 3개
      const affordable = Math.floor((budget - total) / f.pricePerStem);
      const count = Math.min(f.quantity, affordable, 6); // 한 종류당 최대 6송이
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

    // 3. 똑같은 조합은 빼기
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
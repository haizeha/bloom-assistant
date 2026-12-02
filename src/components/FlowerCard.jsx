import { daysSince, COLORS, SELL_SOON_DAYS } from '../utils';

export default function FlowerCard({ flower, onChangeQty, onDelete }) {
  const days = daysSince(flower.arrivedAt);
  const sellSoon = days >= SELL_SOON_DAYS;

  return (
    <div className="flower-card">
      <div className="flower-img">
        {flower.imageUrl ? <img src={flower.imageUrl} alt={flower.name} /> : <span>❀</span>}
      </div>

      <div className="flower-info">
        <div className="flower-title">
          <span className="color-dot" style={{ background: COLORS[flower.color] }} />
          <h3>{flower.name}</h3>
          {sellSoon && <span className="badge">sell soon</span>}
        </div>

        <p className="meta">
          ${flower.pricePerStem.toFixed(2)} / stem · {days === 0 ? 'arrived today' : `${days} days in stock`}
        </p>

        <div className="qty-row">
          <button className="small" onClick={() => onChangeQty(flower, -1)} disabled={flower.quantity <= 0}>−</button>
          <span>{flower.quantity} stems</span>
          <button className="small" onClick={() => onChangeQty(flower, 1)}>+</button>
          <span className="delete" onClick={() => onDelete(flower)}>remove</span>
        </div>
      </div>
    </div>
  );
}
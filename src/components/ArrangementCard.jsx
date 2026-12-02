export default function ArrangementCard({ arrangement, onSave, onDelete, isSaved }) {
    const { name, items, total, occasion } = arrangement;
    const usesAging = items.some((i) => i.sellSoon);
  
    return (
      <div className="arr-card">
        <div className="arr-images">
          {items.map((i) => (
            <div key={i.id} className="arr-img">
              {i.imageUrl ? <img src={i.imageUrl} alt={i.name} /> : <span>❀</span>}
            </div>
          ))}
        </div>
  
        <div className="arr-body">
          <div className="arr-top">
            <h3>{name}</h3>
            {onSave && (
              <span className={`heart ${isSaved ? 'filled' : ''}`} onClick={onSave}>
                {isSaved ? '♥' : '♡'}
              </span>
            )}
            {onDelete && <span className="delete" onClick={onDelete}>remove</span>}
          </div>
  
          {occasion && <p className="meta">for {occasion}</p>}
  
          <p className="arr-list">
            {items.map((i) => `${i.count} ${i.name}`).join(' + ')}
          </p>
  
          <p className="arr-total">${total.toFixed(2)}</p>
  
          {usesAging && <span className="badge">uses aging stock</span>}
        </div>
      </div>
    );
  }
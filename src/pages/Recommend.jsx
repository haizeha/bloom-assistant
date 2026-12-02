import { useEffect, useState } from 'react';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { COLORS } from '../utils';
import { recommend, OCCASIONS, restockIdeas } from '../recommend';
import ArrangementCard from '../components/ArrangementCard';

export default function Recommend({ user }) {
  const [flowers, setFlowers] = useState([]);
  const [saved, setSaved] = useState([]);

  const [occasion, setOccasion] = useState('birthday');
  const [budget, setBudget] = useState(40);
  const [colors, setColors] = useState(OCCASIONS.birthday);
  const [results, setResults] = useState(null); 
  const [savedKeys, setSavedKeys] = useState([]); 
  const [restock, setRestock] = useState([]);

  const flowersRef = collection(db, 'users', user.uid, 'flowers');
  const savedRef = collection(db, 'users', user.uid, 'arrangements');

  
  useEffect(() => {
    return onSnapshot(flowersRef, (snap) => {
      setFlowers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [user.uid]);


  useEffect(() => {
    const q = query(savedRef, orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snap) => {
      setSaved(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [user.uid]);

  function handleOccasion(e) {
    const value = e.target.value;
    setOccasion(value);
    setColors(OCCASIONS[value]); 
  }

  function toggleColor(c) {
    setColors(colors.includes(c) ? colors.filter((x) => x !== c) : [...colors, c]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setResults(recommend(flowers, { colors, budget }));
    setRestock(restockIdeas(flowers, colors));
    setSavedKeys([]);
  }

  async function handleSave(arr, index) {
    if (savedKeys.includes(index)) return; 
    await addDoc(savedRef, { ...arr, occasion, budget, createdAt: Date.now() });
    setSavedKeys([...savedKeys, index]);
  }

  async function handleDelete(arr) {
    await deleteDoc(doc(savedRef, arr.id));
  }

  return (
    <div className="recommend">
      <section className="panel">
        <form className="rec-form" onSubmit={handleSubmit}>
          <label>
            occasion
            <select value={occasion} onChange={handleOccasion}>
              {Object.keys(OCCASIONS).map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </label>

          <label>
            budget — <strong>${budget}</strong>
            <input
              type="range" min="20" max="100" step="5"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </label>

          <div className="color-field">
            <span className="field-label">colors {colors.length === 0 && '(any)'}</span>
            <div className="chips">
              {Object.keys(COLORS).map((c) => (
                <span
                  key={c}
                  className={`chip ${colors.includes(c) ? 'on' : ''}`}
                  onClick={() => toggleColor(c)}
                >
                  <span className="color-dot" style={{ background: COLORS[c] }} />
                  {c}
                </span>
              ))}
            </div>
          </div>

          <button type="submit">find arrangements</button>
        </form>
      </section>

      {results && (
        <section>
          <h2>suggestions</h2>
          {results.length === 0 ? (
            <p className="empty">nothing in stock matches — try more colors or a higher budget.</p>
          ) : (
            <div className="grid">
              {results.map((arr, i) => (
                <ArrangementCard
                  key={i}
                  arrangement={arr}
                  isSaved={savedKeys.includes(i)}
                  onSave={() => handleSave(arr, i)}
                />
              ))}
            </div>
          )}
        </section>
      )}
      {results && restock.length > 0 && (
        <section className="restock">
          <h2>restock ideas</h2>
          {restock.map((r) => (
            <p key={r.color} className="restock-row">
              <span className="color-dot" style={{ background: COLORS[r.color] }} />
              <span>
                low on <strong>{r.color}</strong> ({r.stems} stems) — consider ordering{' '}
                <em>{r.ideas.join(', ')}</em>
              </span>
            </p>
          ))}
        </section>
      )}
      <section>
        <h2>saved</h2>
        {saved.length === 0 ? (
          <p className="empty">tap ♡ on a suggestion to save it here.</p>
        ) : (
          <div className="grid">
            {saved.map((arr) => (
              <ArrangementCard key={arr.id} arrangement={arr} onDelete={() => handleDelete(arr)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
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

// recommendation
export function restockIdeas(flowers, colors) {
  return colors
    .map((color) => {
      const sameColor = flowers.filter((f) => f.color === color);
      const stems = sameColor.reduce((sum, f) => sum + f.quantity, 0);
      if (stems >= LOW_STOCK) return null;

      const have = sameColor.map((f) => f.name);
      const ideas = (CATALOG[color] || []).filter((n) => !have.includes(n)).slice(0, 3);
      return
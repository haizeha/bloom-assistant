import { useEffect, useState } from 'react';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { COLORS } from '../utils';
import { recommend, OCCASIONS } from '../recommend';
import ArrangementCard from '../components/ArrangementCard';

export default function Recommend({ user }) {
  const [flowers, setFlowers] = useState([]);
  const [saved, setSaved] = useState([]);

  const [occasion, setOccasion] = useState('birthday');
  const [budget, setBudget] = useState(40);
  const [colors, setColors] = useState(OCCASIONS.birthday);
  const [results, setResults] = useState(null); // null = 아직 검색 안 함
  const [savedKeys, setSavedKeys] = useState([]); // 이번 결과 중 저장한 것

  const flowersRef = collection(db, 'users', user.uid, 'flowers');
  const savedRef = collection(db, 'users', user.uid, 'arrangements');

  // 재고 불러오기
  useEffect(() => {
    return onSnapshot(flowersRef, (snap) => {
      setFlowers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [user.uid]);

  // 저장한 조합 불러오기 (최신순)
  useEffect(() => {
    const q = query(savedRef, orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snap) => {
      setSaved(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
  }, [user.uid]);

  function handleOccasion(e) {
    const value = e.target.value;
    setOccasion(value);
    setColors(OCCASIONS[value]); // occasion에 맞는 색 자동 선택
  }

  function toggleColor(c) {
    setColors(colors.includes(c) ? colors.filter((x) => x !== c) : [...colors, c]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setResults(recommend(flowers, { colors, budget }));
    setSavedKeys([]);
  }

  async function handleSave(arr, index) {
    if (savedKeys.includes(index)) return; // 중복 저장 방지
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
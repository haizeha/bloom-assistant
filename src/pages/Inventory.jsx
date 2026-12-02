import { useEffect, useState } from 'react';
import {
  collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy,
} from 'firebase/firestore';
import { db } from '../firebase';
import FlowerForm from '../components/FlowerForm';
import FlowerCard from '../components/FlowerCard';

export default function Inventory({ user }) {
  const [flowers, setFlowers] = useState([]);

  // 이 사용자의 꽃 컬렉션 위치
  const flowersRef = collection(db, 'users', user.uid, 'flowers');

  // Firestore 데이터를 실시간으로 불러오기 (오래된 순)
  useEffect(() => {
    const q = query(flowersRef, orderBy('arrivedAt'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setFlowers(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsubscribe;
  }, [user.uid]);

  async function handleAdd(flower) {
    await addDoc(flowersRef, flower);
  }

  async function handleChangeQty(flower, amount) {
    const newQty = Math.max(0, flower.quantity + amount);
    await updateDoc(doc(flowersRef, flower.id), { quantity: newQty });
  }

  async function handleDelete(flower) {
    if (window.confirm(`Remove ${flower.name} from inventory?`)) {
      await deleteDoc(doc(flowersRef, flower.id));
    }
  }

  return (
    <div className="inventory">
      <section className="panel">
        <h2>add to inventory</h2>
        <FlowerForm onAdd={handleAdd} />
      </section>

      <section>
        <h2>in stock</h2>
        {flowers.length === 0 ? (
          <p className="empty">no flowers yet — add your first stems above.</p>
        ) : (
          <div className="grid">
            {flowers.map((f) => (
              <FlowerCard key={f.id} flower={f} onChangeQty={handleChangeQty} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
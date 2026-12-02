import { useState } from 'react';
import { today, COLORS } from '../utils';

const emptyForm = {
  name: '',
  color: 'pink',
  quantity: '',
  pricePerStem: '',
  arrivedAt: today(),
};

export default function FlowerForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAdd({
      name: form.name.trim().toLowerCase(),
      color: form.color,
      quantity: Number(form.quantity),
      pricePerStem: Number(form.pricePerStem),
      arrivedAt: form.arrivedAt,
    });
    setForm({ ...emptyForm, arrivedAt: today() });
  }

  return (
    <form className="flower-form" onSubmit={handleSubmit}>
      <label>
        flower
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. rose" required />
      </label>

      <label>
        color
        <select name="color" value={form.color} onChange={handleChange}>
          {Object.keys(COLORS).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      <label>
        stems
        <input name="quantity" type="number" min="1" value={form.quantity} onChange={handleChange} required />
      </label>

      <label>
        price / stem ($)
        <input name="pricePerStem" type="number" min="0" step="0.5" value={form.pricePerStem} onChange={handleChange} required />
      </label>

      <label>
        received
        <input name="arrivedAt" type="date" value={form.arrivedAt} onChange={handleChange} required />
      </label>

      <button type="submit">add flower</button>
    </form>
  );
}
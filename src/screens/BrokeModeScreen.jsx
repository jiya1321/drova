import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { ALL_DISHES } from '../data/drovaData';

const PRESETS = [80, 100, 150, 200];
const DIETS = ['All', 'Vegetarian', 'Jain', 'Egg', 'Non-vegetarian'];

export default function BrokeModeScreen({ budget, onBudgetChange, cart, onAddToCart, onDecrementCart, onOpenRestaurant, onBack }) {
  const [diet, setDiet] = useState('All');
  const [customInput, setCustomInput] = useState(String(budget));

  const meals = ALL_DISHES.filter((d) => d.price <= budget && (diet === 'All' || d.diet === diet)).sort((a, b) => a.price - b.price);

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Good food. Small budget.</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Broke Mode keeps every order inside your daily limit</p>
          </div>
        </div>
        <span className="pill pill-green"><CheckCircle2 size={13} /> You&apos;re keeping your food budget under control!</span>
      </div>

      <div className="card" style={{ marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div className="chips">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                className={`chip ${budget === p ? 'active' : ''}`}
                onClick={() => {
                  onBudgetChange(p);
                  setCustomInput(String(p));
                }}
              >
                ₹{p}/day
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>Custom:</span>
            <input
              type="number"
              min={50}
              max={500}
              className="input"
              style={{ width: 96, height: 38 }}
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                const val = Number(e.target.value);
                if (val >= 50 && val <= 500) onBudgetChange(val);
              }}
            />
          </div>
        </div>

        <div className="chips">
          {DIETS.map((d) => (
            <button key={d} type="button" className={`chip ${diet === d ? 'active' : ''}`} onClick={() => setDiet(d)}>{d}</button>
          ))}
        </div>
      </div>

      {meals.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36, color: 'var(--muted)' }}>
          No {diet} meals found under ₹{budget}. Try raising your budget slightly.
        </div>
      ) : (
        <div className="grid-4">
          {meals.map((d) => (
            <FoodCard
              key={d.id}
              dish={d}
              qty={cart[d.id] || 0}
              onAdd={() => onAddToCart(d.id)}
              onDecrement={() => onDecrementCart(d.id)}
              onOpenRestaurant={onOpenRestaurant}
            />
          ))}
        </div>
      )}
    </div>
  );
}

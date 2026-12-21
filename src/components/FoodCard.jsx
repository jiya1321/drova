import React from 'react';
import { Star } from 'lucide-react';
import SafeImg from './SafeImg';
import AddButton from './AddButton';

export default function FoodCard({ dish, qty = 0, onAdd, onDecrement, onOpenRestaurant }) {
  return (
    <article className="food-card card-hover">
      <div className="food-card-img" onClick={() => onOpenRestaurant && onOpenRestaurant(dish.restaurantId)}>
        <SafeImg src={dish.image} alt={dish.name} />
        {dish.under99 && (
          <span className="pill pill-green" style={{ position: 'absolute', top: 8, left: 8, background: '#16803c', color: '#fff' }}>
            Under ₹99
          </span>
        )}
      </div>
      <div className="food-card-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className={`veg-dot ${dish.isVeg ? '' : 'nonveg'}`} />
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--green)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            <Star size={11} fill="currentColor" /> {dish.rating}
          </span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>• {dish.diet}</span>
        </div>
        <div className="food-title" onClick={() => onOpenRestaurant && onOpenRestaurant(dish.restaurantId)}>
          {dish.name}
        </div>
        <div className="food-sub">{dish.restaurantName}</div>
        <div className="food-foot">
          <span style={{ fontSize: 16, fontWeight: 800 }}>₹{dish.price}</span>
          <AddButton qty={qty} itemName={dish.name} onAdd={onAdd} onDecrement={onDecrement} />
        </div>
      </div>
    </article>
  );
}

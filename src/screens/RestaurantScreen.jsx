import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, MapPin, Search } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import FoodCard from '../components/FoodCard';

const DIETS = ['All', 'Vegetarian', 'Jain', 'Egg', 'Non-vegetarian'];

export default function RestaurantScreen({ restaurant, cart, onAddToCart, onDecrementCart, onBack }) {
  const [query, setQuery] = useState('');
  const [diet, setDiet] = useState('All');

  if (!restaurant) return null;

  const menu = restaurant.menu.filter((item) => {
    const dOk = diet === 'All' || item.diet === diet;
    const qOk = !query.trim() || item.name.toLowerCase().includes(query.trim().toLowerCase());
    return dOk && qOk;
  });

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back">
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800 }}>{restaurant.name}</h1>
            <p style={{ fontSize: 12.5, color: 'var(--muted)' }}>{restaurant.cuisine}</p>
          </div>
        </div>
        <span className="concept-chip">Concept prototype</span>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ height: 220, position: 'relative' }}>
          <SafeImg src={restaurant.image} alt={restaurant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: 16, display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 13.5, fontWeight: 600, color: 'var(--text-2)' }}>
            <span className="rating-badge">{restaurant.rating} <Star size={11} fill="#fff" color="#fff" /></span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Clock size={14} color="#FC8019" /> {restaurant.deliveryTime}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><MapPin size={14} color="#FC8019" /> {restaurant.area}</span>
          </div>
          <span className="pill pill-orange">Starts at {restaurant.startingPrice}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search food menu..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="chips">
          {DIETS.map((d) => (
            <button key={d} type="button" className={`chip ${diet === d ? 'active' : ''}`} onClick={() => setDiet(d)}>{d}</button>
          ))}
        </div>
      </div>

      {menu.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 30, color: 'var(--muted)' }}>
          No menu items match your filter.
        </div>
      ) : (
        <div className="grid-4">
          {menu.map((item) => (
            <FoodCard
              key={item.id}
              dish={{ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name }}
              qty={cart[item.id] || 0}
              onAdd={() => onAddToCart(item.id)}
              onDecrement={() => onDecrementCart(item.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

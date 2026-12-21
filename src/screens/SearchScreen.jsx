import React, { useState, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import RestaurantCard from '../components/RestaurantCard';
import { CATEGORIES, ALL_DISHES, RESTAURANTS } from '../data/drovaData';

export default function SearchScreen({ initialQuery = '', cart, onAddToCart, onDecrementCart, onOpenRestaurant }) {
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState(CATEGORIES.some((c) => c.id === initialQuery) ? initialQuery : 'All');

  const q = query.trim().toLowerCase();

  const dishes = useMemo(
    () =>
      ALL_DISHES.filter((d) => {
        const cOk = cat === 'All' || d.category === cat;
        const qOk =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.restaurantName.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q);
        return cOk && qOk;
      }),
    [cat, q]
  );

  const restaurants = useMemo(
    () =>
      RESTAURANTS.filter((r) => {
        const qOk = !q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q);
        return qOk;
      }),
    [q]
  );

  return (
    <div className="container fade-in">
      <div className="sec-head">
        <div>
          <h1 className="sec-title" style={{ fontSize: 26 }}>Explore Food</h1>
          <p className="sec-sub">Search dishes, combos, and campus restaurants</p>
        </div>
      </div>

      <div className="search-box" style={{ marginBottom: 14 }}>
        <Search size={18} color="#FC8019" />
        <input
          autoFocus
          placeholder="Search for food or restaurants..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (cat !== 'All') setCat('All');
          }}
        />
        {query && (
          <button type="button" style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--muted)' }} onClick={() => setQuery('')}>
            <X size={16} />
          </button>
        )}
      </div>

      <div className="chips" style={{ marginBottom: 20 }}>
        <button type="button" className={`chip ${cat === 'All' ? 'active' : ''}`} onClick={() => setCat('All')}>All</button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`chip ${cat === c.id ? 'active' : ''}`}
            onClick={() => {
              setCat(c.id);
              setQuery('');
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      {restaurants.length > 0 && (
        <section className="sec" style={{ marginTop: 0 }}>
          <h2 className="sec-title" style={{ fontSize: 18, marginBottom: 12 }}>Restaurants ({restaurants.length})</h2>
          <div className="grid-4">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} onClick={onOpenRestaurant} />
            ))}
          </div>
        </section>
      )}

      <section className="sec">
        <h2 className="sec-title" style={{ fontSize: 18, marginBottom: 12 }}>Dishes ({dishes.length})</h2>
        {dishes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 36, color: 'var(--muted)' }}>
            No dishes match your search. Try Momos, Biryani, or Pizza.
          </div>
        ) : (
          <div className="grid-4">
            {dishes.map((d) => (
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
      </section>
    </div>
  );
}

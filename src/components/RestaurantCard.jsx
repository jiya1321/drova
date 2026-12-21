import React from 'react';
import { Star, Clock } from 'lucide-react';
import SafeImg from './SafeImg';

export default function RestaurantCard({ restaurant, onClick }) {
  return (
    <article className="rest-card card-hover" onClick={() => onClick(restaurant.id)}>
      <div className="rest-img">
        <SafeImg src={restaurant.image} alt={restaurant.name} />
        <div className="rest-offer">Starts at {restaurant.startingPrice}</div>
      </div>
      <div style={{ padding: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {restaurant.name}
          </h3>
          <span className="rating-badge">
            {restaurant.rating} <Star size={10} fill="#fff" color="#fff" />
          </span>
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--text-2)', marginTop: 3 }}>{restaurant.cuisine}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 7, fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={12} /> {restaurant.deliveryTime}
          </span>
          <span>{restaurant.area}</span>
        </div>
      </div>
    </article>
  );
}

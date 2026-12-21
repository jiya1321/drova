import React from 'react';
import { ArrowRight, Users, Clock, AlertCircle, Search } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import FoodCard from '../components/FoodCard';
import RestaurantCard from '../components/RestaurantCard';
import {
  CATEGORIES,
  DROVA_SPECIALS,
  ALL_DISHES,
  RESTAURANTS,
  calcDropFee,
  getNextFeeInfo,
} from '../data/drovaData';

export default function HomeScreen({
  cart,
  onAddToCart,
  onDecrementCart,
  activeDrop,
  messMeals,
  onOpenSearch,
  onOpenRestaurant,
  onNavigate,
}) {
  const under99 = ALL_DISHES.filter((d) => d.under99).slice(0, 5);
  const dinner = messMeals.find((m) => m.id === 'dinner') || messMeals[2];
  const fee = calcDropFee(activeDrop.participants);
  const next = getNextFeeInfo(activeDrop.participants);
  const pct = Math.min(100, Math.round((activeDrop.participants / activeDrop.target) * 100));

  return (
    <div className="container fade-in">
      {/* Compact Search Bar */}
      <div
        className="search-box"
        role="button"
        tabIndex={0}
        onClick={() => onOpenSearch('')}
        onKeyDown={(e) => e.key === 'Enter' && onOpenSearch('')}
        style={{ marginBottom: 18, cursor: 'text' }}
      >
        <Search size={18} color="#FC8019" />
        <input readOnly placeholder="Search for biryani, momos, burgers, restaurants..." />
      </div>

      {/* Hero Promotional Banner */}
      <section className="hero-banner">
        <div className="hero-body">
          <span className="hero-eyebrow">HOSTEL GROUP ORDERING</span>
          <h1 className="hero-h1">Hostel food not hitting today?</h1>
          <p className="hero-p">Join a Drop. Eat better. Pay less.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
            <button type="button" className="btn btn-white" onClick={() => onNavigate('drops')}>
              Explore Drops <ArrowRight size={16} />
            </button>
            <button type="button" className="btn" style={{ background: 'rgba(0,0,0,0.2)', color: '#fff' }} onClick={() => onNavigate('broke')}>
              Open Broke Mode
            </button>
          </div>
        </div>
        <div className="hero-media">
          <SafeImg src="/images/bright-biryani.jpg" alt="Hot biryani bowl" />
        </div>
      </section>

      {/* Food Categories */}
      <section className="sec">
        <div className="sec-head">
          <h2 className="sec-title">What&apos;s on your mind?</h2>
        </div>
        <div className="h-scroll">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="cat-card" onClick={() => onOpenSearch(c.id)}>
              <span className="cat-img"><SafeImg src={c.image} alt={c.label} /></span>
              <span className="cat-name">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Active Drop + Mess Radar Previews */}
      <section className="sec grid-2">
        {/* Active Drop Preview */}
        <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, borderColor: 'var(--orange-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="pill pill-orange">● ACTIVE DROP</span>
            <span style={{ fontSize: 12, color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={12} /> Closes {activeDrop.closesAt}
            </span>
          </div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800 }}>{activeDrop.name}</h2>
            <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 2 }}>
              {activeDrop.participants} students joined • Current fee: <strong style={{ color: 'var(--orange)' }}>₹{fee}</strong>
            </p>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Users size={14} color="#FC8019" /> {activeDrop.participants}/{activeDrop.target}
              </span>
              <span style={{ color: next.needed === 0 ? 'var(--green)' : 'var(--orange)' }}>
                {next.needed === 0 ? '₹10 delivery unlocked!' : `${next.needed} more to unlock a lower delivery fee`}
              </span>
            </div>
            <div className="prog-bg">
              <div className={`prog-fill ${next.needed === 0 ? 'green' : ''}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
            <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => onNavigate('live-drop')}>
              Join Drop <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('drops')}>
              All Drops
            </button>
          </div>
        </article>

        {/* Mess Radar Preview */}
        <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="pill pill-red">
              <AlertCircle size={12} /> Skip Alert
            </span>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>{dinner.votes} votes</span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <SafeImg
              src={dinner.image}
              alt={dinner.name}
              style={{ width: 76, height: 76, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }}
            />
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>What&apos;s cooking in your mess today?</h2>
              <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 4 }}>
                Dinner: <strong>{dinner.name}</strong>
              </p>
              <p style={{ fontSize: 13, fontWeight: 800, color: 'var(--red)', marginTop: 2 }}>
                Rating: {dinner.rating.toFixed(1)}/5
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => onNavigate('mess-radar')}>
              Check Mess Radar
            </button>
            <button type="button" className="btn btn-soft" onClick={() => onNavigate('mess-report')}>
              Report
            </button>
          </div>
        </article>
      </section>

      {/* DROVA Specials */}
      <section className="sec">
        <div className="sec-head">
          <div>
            <h2 className="sec-title">DROVA specials</h2>
            <p className="sec-sub">Curated for hostel evenings</p>
          </div>
        </div>
        <div className="grid-4">
          {DROVA_SPECIALS.map((s) => (
            <article
              key={s.id}
              className="food-card card-hover"
              style={{ cursor: 'pointer' }}
              onClick={() => onNavigate(s.target)}
            >
              <div className="food-card-img" style={{ aspectRatio: '16 / 10' }}>
                <SafeImg src={s.image} alt={s.title} />
              </div>
              <div className="food-card-body">
                <div className="food-title">{s.title}</div>
                <div className="food-sub">{s.sub}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Meals Under ₹99 */}
      <section className="sec">
        <div className="sec-head">
          <div>
            <h2 className="sec-title">Meals under ₹99</h2>
            <p className="sec-sub">Affordable student picks with real taste</p>
          </div>
          <button type="button" className="sec-link" onClick={() => onNavigate('broke')}>
            Open Broke Mode →
          </button>
        </div>
        <div className="grid-5">
          {under99.map((dish) => (
            <FoodCard
              key={dish.id}
              dish={dish}
              qty={cart[dish.id] || 0}
              onAdd={() => onAddToCart(dish.id)}
              onDecrement={() => onDecrementCart(dish.id)}
              onOpenRestaurant={onOpenRestaurant}
            />
          ))}
        </div>
      </section>

      {/* Popular Near Campus */}
      <section className="sec">
        <div className="sec-head">
          <div>
            <h2 className="sec-title">Popular near campus</h2>
            <p className="sec-sub">Trusted kitchens delivering to Chitkara University Hostel</p>
          </div>
        </div>
        <div className="grid-4">
          {RESTAURANTS.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} onClick={onOpenRestaurant} />
          ))}
        </div>
      </section>
    </div>
  );
}

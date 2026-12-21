import React from 'react';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Users,
  Check,
  ShoppingCart,
  UserPlus,
  Shield,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  NORMAL_DELIVERY_FEE,
  DROP_TIERS,
  FRIENDS,
  RESTAURANTS,
  calcDropFee,
  getPotentialSavings,
  formatStudentsCount,
} from '../data/drovaData';

function formatTimer(secs) {
  const m = Math.floor(Math.max(0, secs) / 60);
  const s = Math.max(0, secs) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function DropDetailScreen({
  selectedHostel,
  dinnerJoined,
  dinnerTarget = 10,
  secondsLeft,
  isUserJoined,
  onJoin,
  onLeave,
  onAddPeers,
  onResetDrop,
  onGoCart,
  onInviteFriends,
  onBecomeCaptain,
  onOpenRestaurant,
  onBackToAllDrops,
}) {
  const isClosed = secondsLeft <= 0;
  const clampedJoined = Math.min(dinnerJoined, dinnerTarget);
  const targetHit = dinnerJoined >= dinnerTarget;
  const remaining = Math.max(0, dinnerTarget - clampedJoined);
  const pct = Math.min(100, Math.round((clampedJoined / dinnerTarget) * 100));

  const currentPooledEst = calcDropFee(clampedJoined);
  const potentialSavings = getPotentialSavings(clampedJoined);

  return (
    <div className="container page-fade">
      {/* Back link */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <button
          type="button"
          onClick={onBackToAllDrops}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--text-2)',
            fontSize: 13.5,
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
          }}
        >
          <ArrowLeft size={16} /> All Drops
        </button>
        <span className="concept-chip">Concept prototype</span>
      </div>

      {/* Big Orange Header Card */}
      <section
        style={{
          background: 'var(--orange)',
          color: '#fff',
          borderRadius: '16px 16px 0 0',
          padding: '24px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
          border: '1px solid var(--border)',
          borderBottom: 'none',
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-block',
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              background: isClosed ? '#b91c1c' : 'rgba(18,18,18,0.28)',
              padding: '4px 10px',
              borderRadius: 6,
              marginBottom: 10,
            }}
          >
            {isClosed ? 'CLOSED' : 'OPEN'}
          </span>
          <h1 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 800, letterSpacing: '-0.02em' }}>
            {selectedHostel.name} 8:30 PM Dinner Drop
          </h1>
          <p style={{ fontSize: 13.5, opacity: 0.92, marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <MapPin size={14} /> {selectedHostel.gate} . {selectedHostel.name}
          </p>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', opacity: 0.85 }}>
            Order deadline
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 4,
              background: 'rgba(18,18,18,0.26)',
              padding: '6px 12px',
              borderRadius: 10,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            <Clock size={16} />
            {isClosed ? 'CLOSED' : `${formatTimer(secondsLeft)} left`}
          </div>
        </div>
      </section>

      {/* Dark Main Panel */}
      <section
        className="card"
        style={{ borderRadius: '0 0 16px 16px', padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}
      >
        {/* Grammar-accurate row */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 15, fontWeight: 800 }}>
              <Users size={17} color="#FC8019" />
              {formatStudentsCount(clampedJoined)}
            </span>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: targetHit ? 'var(--green)' : 'var(--orange-bright)' }}>
              {targetHit ? 'Target hit, fee unlocked' : `${remaining} more needed for pooled fee`}
            </span>
          </div>

          <div className="prog-track" style={{ height: 11 }}>
            <div className={`prog-fill ${targetHit ? 'green' : ''}`} style={{ width: `${pct}%` }} />
          </div>

          <div className="tiers-row">
            {DROP_TIERS.map((t) => (
              <div key={t.min} className={`tier-box ${clampedJoined >= t.min ? 'reached' : ''} ${currentPooledEst === t.fee ? 'active' : ''}`}>
                <div className="tier-fee">{t.label}</div>
                <div className="tier-req">{t.min}+ joined</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Stat Boxes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <div className="card-sm" style={{ background: 'var(--card-2)' }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Normal Delivery
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-2)', textDecoration: 'line-through', marginTop: 4 }}>
              Rs {NORMAL_DELIVERY_FEE}
            </div>
          </div>
          <div className="card-sm" style={{ background: 'var(--card-2)', borderColor: 'rgba(252,128,25,0.45)' }}>
            <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Current Pooled Est.
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--orange-bright)', marginTop: 2 }}>
              {currentPooledEst === 0 ? 'FREE' : `Rs ${currentPooledEst}`}
            </div>
          </div>
          <div className="card-sm" style={{ background: 'var(--green-tint)', borderColor: 'rgba(34,197,94,0.35)' }}>
            <div style={{ fontSize: 11.5, color: 'var(--green)', fontWeight: 700, textTransform: 'uppercase' }}>
              Potential Savings
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--green)', marginTop: 4 }}>
              Rs {potentialSavings}
            </div>
          </div>
        </div>

        {/* Honesty Note */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 12,
            background: targetHit ? 'var(--green-tint)' : 'var(--orange-tint)',
            border: `1px solid ${targetHit ? 'rgba(34,197,94,0.35)' : 'rgba(232,115,12,0.35)'}`,
            fontSize: 13,
            color: 'var(--text-2)',
            lineHeight: 1.5,
          }}
        >
          {targetHit
            ? 'Target hit! Your pooled delivery fee is unlocked. Confirm your order in Cart & Checkout before the deadline.'
            : 'Threshold not reached yet. Normal delivery fee applies unless enough students join and confirm. The final payable amount is shown and confirmed by you at checkout.'}
        </div>

        {/* Expected Delivery Window (strictly after Drop closes!) */}
        <div style={{ fontSize: 13.5, color: 'var(--text-2)' }}>
          Expected Delivery Window: <strong style={{ color: 'var(--text)' }}>9:00 PM - 9:30 PM</strong>
        </div>

        {/* Main Actions: Joined / Go to Cart & Checkout / Leave */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {isUserJoined ? (
            <button
              type="button"
              disabled
              style={{
                height: 44,
                padding: '0 18px',
                borderRadius: 12,
                border: '1px solid rgba(34,197,94,0.45)',
                background: 'var(--green-tint)',
                color: 'var(--green)',
                fontSize: 14,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Check size={16} /> Joined
            </button>
          ) : (
            <button type="button" className="btn-orange" disabled={isClosed} onClick={onJoin}>
              {isClosed ? 'Closed' : 'Join Drop'}
            </button>
          )}

          <button type="button" className="btn-orange" onClick={onGoCart}>
            <ShoppingCart size={16} /> Go to Cart &amp; Checkout
          </button>

          {isUserJoined && (
            <button type="button" className="btn-dark" onClick={onLeave}>
              Leave
            </button>
          )}
        </div>

        {/* Live Avatars + Invite + Captain */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingTop: 14,
            borderTop: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="avatar-stack">
              {FRIENDS.map((f) => (
                <span key={f.id} className="sq-avatar" style={{ background: f.color }}>{f.initials}</span>
              ))}
              {clampedJoined > 3 && (
                <span className="sq-avatar" style={{ background: '#333', fontSize: 10 }}>
                  +{clampedJoined - 3}
                </span>
              )}
            </div>
            <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
              Fill the Drop bonus active
            </span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn-dark" style={{ height: 38, fontSize: 12.5 }} onClick={onInviteFriends}>
              <UserPlus size={14} /> Invite friends
            </button>
            <button type="button" className="btn-dark" style={{ height: 38, fontSize: 12.5 }} onClick={onBecomeCaptain}>
              <Shield size={14} /> Become Drop Captain
            </button>
          </div>
        </div>

        {/* Demo Simulation Control Box */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            padding: '12px 14px',
            borderRadius: 12,
            border: '1px dashed var(--border-strong)',
            background: '#161616',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--orange-bright)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Demo Simulation Control
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>
              Simulate students joining to watch fee, progress &amp; savings update live.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn-orange" style={{ height: 36, fontSize: 12.5, padding: '0 14px' }} disabled={isClosed || targetHit} onClick={onAddPeers}>
              +3 Peers
            </button>
            <button type="button" className="btn-dark" style={{ height: 36, fontSize: 12.5, padding: '0 12px' }} onClick={onResetDrop}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>
      </section>

      {/* Eligible Restaurants Section */}
      <section className="sec">
        <div className="sec-head">
          <div>
            <h2 className="sec-title">Order from Eligible Restaurants</h2>
            <p className="sec-sub">{RESTAURANTS.length} partner kitchens delivering in this Drop</p>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {RESTAURANTS.map((rest) => (
            <article
              key={rest.id}
              className="card"
              style={{ padding: 0, overflow: 'hidden', cursor: 'pointer' }}
              onClick={() => onOpenRestaurant(rest.id)}
            >
              <div style={{ height: 140, overflow: 'hidden' }}>
                <img src={rest.image} alt={rest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: 13 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {rest.name}
                  </h3>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--green)', display: 'inline-flex', alignItems: 'center', gap: 3, flexShrink: 0 }}>
                    <Star size={11} fill="#22c55e" color="#22c55e" /> {rest.rating}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {rest.cuisine}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 6, fontWeight: 600 }}>
                  {rest.deliveryTime} • {rest.offer}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

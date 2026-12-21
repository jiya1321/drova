import React from 'react';
import { ArrowLeft, Clock, Share2, Users, RotateCcw, ShoppingCart, Shield } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import { INITIAL_PARTICIPANTS, calcDropFee, getNextFeeInfo } from '../data/drovaData';

function formatTimer(secs) {
  const m = Math.floor(Math.max(0, secs) / 60);
  const s = Math.max(0, secs) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function LiveDropScreen({
  drop,
  secondsLeft,
  isJoined,
  onJoin,
  onSimAdd,
  onReset,
  onInvite,
  onBack,
  onNavigate,
}) {
  const fee = calcDropFee(drop.participants);
  const next = getNextFeeInfo(drop.participants);
  const r = 68;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, drop.participants / drop.target);
  const offset = circ * (1 - pct);

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>{drop.name}</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>{drop.restaurant} • Closes {drop.closesAt} • Arrives {drop.eta}</p>
          </div>
        </div>
        <span className="pill pill-orange" style={{ fontSize: 13, padding: '6px 12px' }}>
          <Clock size={14} /> {formatTimer(secondsLeft)} left
        </span>
      </div>

      <div className="split-layout">
        {/* Left Main Live Visualizer */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 26, padding: 26 }}>
            {/* Circular Progress Ring */}
            <div style={{ position: 'relative', width: 168, height: 168, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <svg width="168" height="168" viewBox="0 0 168 168" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="84" cy="84" r={r} fill="none" stroke="var(--bg-soft)" strokeWidth="14" />
                <circle
                  cx="84"
                  cy="84"
                  r={r}
                  fill="none"
                  stroke={fee === 10 ? '#16803c' : '#fc8019'}
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              </svg>
              <div style={{ position: 'absolute', textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>
                  {drop.participants}/{drop.target}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, marginTop: 3 }}>joined</div>
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className={`pill ${fee === 10 ? 'pill-green' : 'pill-orange'}`} style={{ alignSelf: 'flex-start' }}>
                {fee === 10 ? 'Milestone unlocked!' : 'Filling fast'}
              </span>
              <div style={{ fontSize: 22, fontWeight: 800 }}>
                {next.needed === 0
                  ? '₹10 delivery unlocked for everyone!'
                  : `${next.needed} more students needed to unlock ₹${next.nextFee}.`}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-2)' }}>
                Current delivery fee: <strong style={{ color: 'var(--orange)', fontSize: 18 }}>₹{fee}</strong> (Normal: <span style={{ textDecoration: 'line-through' }}>₹40</span>)
              </div>

              <div className="tiers">
                <div className={`tier-item ${fee === 40 ? 'active' : ''}`}><div className="tier-fee">₹40</div><div className="tier-lbl">1–9</div></div>
                <div className={`tier-item ${fee === 25 ? 'active' : ''}`}><div className="tier-fee">₹25</div><div className="tier-lbl">10–24</div></div>
                <div className={`tier-item ${fee === 10 ? 'active' : ''}`}><div className="tier-fee">₹10</div><div className="tier-lbl">25+</div></div>
              </div>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn btn-primary" onClick={onJoin}>
                {isJoined ? 'Joined ✓' : 'Join Drop'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => onNavigate('broke')}>
                Browse Food
              </button>
              <button type="button" className="btn btn-soft" onClick={() => onNavigate('cart')}>
                <ShoppingCart size={15} /> Go to Cart
              </button>
              <button type="button" className="btn btn-soft" onClick={onInvite}>
                <Share2 size={15} /> Invite friends
              </button>
            </div>
          </div>

          {/* Demo Simulator */}
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, borderStyle: 'dashed' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--orange)', textTransform: 'uppercase' }}>Live Demo Simulator</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>Simulate students joining to watch fee milestones drop live</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onSimAdd(1)}>+1 Student</button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onSimAdd(3)}>+3 Students</button>
              <button type="button" className="btn btn-soft btn-sm" onClick={onReset}><RotateCcw size={13} /> Reset</button>
            </div>
          </div>
        </div>

        {/* Right Participants Panel */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <SafeImg src={drop.image} alt={drop.name} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
            <div style={{ padding: 16 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Users size={16} color="#FC8019" /> Joined participants
              </h3>
              {INITIAL_PARTICIPANTS.map((p) => (
                <div key={p.id} className="row-line">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="avatar-sm" style={{ width: 32, height: 32, fontSize: 11, background: p.color }}>{p.initials}</span>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700 }}>{p.name} • {p.room}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{p.meal}</div>
                    </div>
                  </div>
                  <span className="pill pill-green">Paid</span>
                </div>
              ))}
            </div>
          </div>

          <button type="button" className="btn btn-soft btn-full" onClick={() => onNavigate('captain')}>
            <Shield size={16} color="#FC8019" /> Become Drop Captain
          </button>
        </aside>
      </div>
    </div>
  );
}

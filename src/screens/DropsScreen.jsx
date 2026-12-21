import React from 'react';
import { Clock, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import { calcDropFee, getNextFeeInfo } from '../data/drovaData';

export default function DropsScreen({ drops, onOpenLiveDrop, onJoinDrop, onNavigate }) {
  return (
    <div className="container fade-in">
      <div className="sec-head">
        <div>
          <h1 className="sec-title" style={{ fontSize: 28 }}>Better food. Better deals. Together.</h1>
          <p className="sec-sub">
            Join a Drop with other students. Everyone orders and pays individually, but deliveries are coordinated together.
          </p>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('captain')}>
          Become Drop Captain
        </button>
      </div>

      {/* Proposed Pilot Fee Table */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
          <h2 style={{ fontSize: 16, fontWeight: 800 }}>Proposed pilot delivery fee structure</h2>
          <span className="concept-chip">Prototype assumptions • not actual Swiggy pricing</span>
        </div>
        <div className="tiers">
          <div className="tier-item"><div className="tier-fee">₹40</div><div className="tier-lbl">1–9 students</div></div>
          <div className="tier-item"><div className="tier-fee">₹25</div><div className="tier-lbl">10–24 students</div></div>
          <div className="tier-item active"><div className="tier-fee">₹10</div><div className="tier-lbl">25+ students</div></div>
        </div>
      </div>

      <div className="grid-3">
        {drops.map((d) => {
          const fee = calcDropFee(d.participants);
          const next = getNextFeeInfo(d.participants);
          const pct = Math.min(100, Math.round((d.participants / d.target) * 100));
          return (
            <article key={d.id} className="food-card card-hover">
              <div className="food-card-img" style={{ aspectRatio: '16 / 9' }} onClick={() => onOpenLiveDrop(d.id)}>
                <SafeImg src={d.image} alt={d.name} />
                <span className="pill pill-orange" style={{ position: 'absolute', top: 10, left: 10, background: '#fc8019', color: '#fff', border: 'none' }}>
                  {d.status}
                </span>
              </div>
              <div className="food-card-body" style={{ gap: 8 }}>
                <h2 style={{ fontSize: 18, fontWeight: 800 }}>{d.name}</h2>
                <div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{d.restaurant}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> Closes {d.closesAt}</span>
                  <span>Arrives {d.eta}</span>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700, marginBottom: 5 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Users size={13} color="#FC8019" /> {d.participants}/{d.target} joined</span>
                    <span style={{ color: 'var(--orange)' }}>Fee: ₹{fee}</span>
                  </div>
                  <div className="prog-bg"><div className={`prog-fill ${next.needed === 0 ? 'green' : ''}`} style={{ width: `${pct}%` }} /></div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 4 }}>
                    {next.needed === 0 ? '₹10 delivery fee unlocked!' : `${next.needed} more to unlock ₹${next.nextFee} delivery`}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
                  <button type="button" className="btn btn-primary btn-full btn-sm" style={{ height: 38 }} onClick={() => { onJoinDrop(d.id); onOpenLiveDrop(d.id); }}>
                    JOIN THIS DROP <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="card" style={{ marginTop: 18, display: 'flex', gap: 10, alignItems: 'center', background: 'var(--orange-tint)', borderColor: 'var(--orange-border)' }}>
        <ShieldCheck size={20} color="#FC8019" style={{ flexShrink: 0 }} />
        <p style={{ fontSize: 13, color: 'var(--text-2)' }}>
          <strong>Separate carts. Individual payments.</strong> If the target is not reached, you clearly see the final delivery fee before checkout and can back out anytime.
        </p>
      </div>
    </div>
  );
}

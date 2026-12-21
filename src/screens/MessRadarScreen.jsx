import React, { useState } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import { WEEKLY_MESS_CHART } from '../data/drovaData';

export default function MessRadarScreen({ messMeals, onSubmitVote, onBack, onNavigate }) {
  const [activeVoteId, setActiveVoteId] = useState(null);
  const [userChoices, setUserChoices] = useState({});

  const handleAction = (mealId, label, deltaRating) => {
    setUserChoices((prev) => ({ ...prev, [mealId]: label }));
    onSubmitVote(mealId, deltaRating);
    setActiveVoteId(null);
  };

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Your mess. Your ratings.</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Know what&apos;s worth eating today.</p>
          </div>
        </div>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('mess-report')}>
          View Weekly Report
        </button>
      </div>

      <div className="grid-3">
        {messMeals.map((m) => {
          const isLow = m.rating < 2.5;
          const choice = userChoices[m.id];
          return (
            <article key={m.id} className="food-card">
              <div className="food-card-img" style={{ aspectRatio: '16 / 10' }}>
                <SafeImg src={m.image} alt={m.name} />
                <span
                  className={`pill ${isLow ? 'pill-red' : 'pill-green'}`}
                  style={{ position: 'absolute', top: 10, left: 10, background: isLow ? '#dc2626' : '#16803c', color: '#fff' }}
                >
                  {m.slot}
                </span>
              </div>
              <div className="food-card-body" style={{ gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: 18, fontWeight: 800 }}>{m.name}</h2>
                  <span style={{ fontSize: 14, fontWeight: 800, color: isLow ? 'var(--red)' : 'var(--green)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    <Star size={14} fill="currentColor" /> {m.rating.toFixed(1)}/5
                  </span>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>{m.votes} student votes</div>

                {choice && <span className="pill pill-orange">Your vote: {choice}</span>}

                {activeVoteId === m.id ? (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
                    <button type="button" className="btn btn-soft btn-sm" style={{ padding: '0 4px', fontSize: 11.5 }} onClick={() => handleAction(m.id, 'Eat Today', 4.6)}>
                      Eat Today
                    </button>
                    <button type="button" className="btn btn-soft btn-sm" style={{ padding: '0 4px', fontSize: 11.5 }} onClick={() => handleAction(m.id, 'Your Choice', 3.2)}>
                      Your Choice
                    </button>
                    <button type="button" className="btn btn-sm" style={{ padding: '0 4px', fontSize: 11.5, background: 'var(--red-tint)', color: 'var(--red)' }} onClick={() => handleAction(m.id, 'Skip Alert', 1.5)}>
                      Skip Alert
                    </button>
                  </div>
                ) : (
                  <button type="button" className="btn btn-primary btn-full btn-sm" style={{ marginTop: 4 }} onClick={() => setActiveVoteId(m.id)}>
                    Rate this meal
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Weekly Mess Quality Chart */}
      <section className="card sec">
        <div className="sec-head" style={{ marginBottom: 6 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>Weekly mess quality chart</h2>
            <p className="sec-sub">Highest: Sunday Special (4.5/5) • Lowest: Saturday Tinda (1.8/5)</p>
          </div>
        </div>
        <div className="bar-chart">
          {WEEKLY_MESS_CHART.map((w) => (
            <div key={w.day} className="bar-col">
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-2)' }}>{w.rating}</span>
              <div
                className={`bar-fill ${w.rating < 2.5 ? 'high' : w.rating >= 4 ? 'good' : ''}`}
                style={{ height: `${(w.rating / 5) * 100}%` }}
              />
              <span style={{ fontSize: 11.5, fontWeight: 700 }}>{w.day}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { ArrowLeft, Copy, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { STATUS_TIMELINE } from '../data/drovaData';

function DemoQr({ code }) {
  const size = 21;
  const grid = useMemo(() => {
    let seed = 42;
    for (let i = 0; i < code.length; i += 1) seed = (seed * 31 + code.charCodeAt(i)) % 999983;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const g = Array.from({ length: size }, () => Array(size).fill(false));
    const finder = (r0, c0) => {
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 7; c += 1) {
          g[r0 + r][c0 + c] = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        }
      }
    };
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if ((r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8)) continue;
        g[r][c] = rand() > 0.48;
      }
    }
    return g;
  }, [code]);

  return (
    <svg width="164" height="164" viewBox={`0 0 ${size} ${size}`} aria-label={`QR code for ${code}`}>
      <rect width={size} height={size} fill="#fff" />
      {grid.map((row, r) => row.map((on, c) => (on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#1e1e1e" /> : null)))}
    </svg>
  );
}

export default function GatePassScreen({ order, user, onCopy, onCollect, onBack }) {
  const [safePickup, setSafePickup] = useState(true);
  const [altCollector, setAltCollector] = useState('');
  const [stepIdx, setStepIdx] = useState(order?.status === 'Collected' ? 4 : 2);

  const active = order || {
    id: 'DRV-4821',
    code: 'DRV-4821',
    restaurant: 'Campus Food Hub',
    gate: `${user.hostel} Main Gate`,
    items: [{ id: 'paneer-roll', name: 'Paneer Roll', qty: 1, price: 89 }],
    total: 114,
  };

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Gate Pass</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Order {active.id} • {active.restaurant}</p>
          </div>
        </div>
        <span className={`pill ${stepIdx === 4 ? 'pill-green' : 'pill-orange'}`}>
          {STATUS_TIMELINE[stepIdx]}
        </span>
      </div>

      <div className="split-layout">
        <div className="card" style={{ textAlign: 'center', padding: 28 }}>
          <span className="pill pill-orange" style={{ fontSize: 13, padding: '6px 14px' }}>
            <MapPin size={14} /> {active.gate}
          </span>
          <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', marginTop: 14 }}>
            Pickup Verification Code
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: '0.06em', marginTop: 2 }}>{active.code}</div>
          <div className="qr-box"><DemoQr code={active.code} /></div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 14 }}>
            Student: <strong>{user.name}</strong> • {user.hostel}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-outline" onClick={() => onCopy(active.code)}>
              <Copy size={15} /> Copy code
            </button>
            <button
              type="button"
              className="btn btn-green"
              disabled={stepIdx === 4}
              onClick={() => {
                setStepIdx(4);
                onCollect(active.id);
              }}
            >
              <CheckCircle2 size={16} /> {stepIdx === 4 ? 'Collected' : 'Mark as collected'}
            </button>
          </div>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>Status timeline</h3>
            <div className="timeline">
              {STATUS_TIMELINE.map((st, idx) => (
                <div key={st} className={`tl-step ${idx < stepIdx ? 'done' : idx === stepIdx ? 'current' : ''}`}>
                  <span className="tl-dot" />
                  <span>{st}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ fontSize: 16, fontWeight: 800 }}>Items ordered</h3>
            {active.items.map((i, idx) => (
              <div key={idx} className="bill-line"><span>{i.qty}× {i.name}</span><strong>₹{i.price * i.qty}</strong></div>
            ))}
            <div className="bill-line total"><span>Paid (Demo)</span><span>₹{active.total}</span></div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={16} color="#16803c" /> Safe Pickup
              </span>
              <button type="button" role="switch" aria-checked={safePickup} className={`switch ${safePickup ? 'on' : ''}`} onClick={() => setSafePickup((v) => !v)}>
                <span className="switch-knob" />
              </button>
            </div>
            <div className="field">
              <label>Alternate collector (optional)</label>
              <input className="input" placeholder="e.g. Kabir (Room C-315)" value={altCollector} onChange={(e) => setAltCollector(e.target.value)} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ArrowLeft, Shield, CheckCircle2, Gift } from 'lucide-react';

export default function CaptainScreen({ onBack, onToast }) {
  const [floor, setFloor] = useState('Floor 2');
  const [enrolled, setEnrolled] = useState(false);
  const [checks, setChecks] = useState({ verify: true, alert: false, deliver: false });

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Drop Captain</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Collect orders for your hostel floor &amp; reduce gate crowding</p>
          </div>
        </div>
      </div>

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ background: 'var(--orange-tint)', borderColor: 'var(--orange-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Shield size={28} color="#FC8019" />
              <div>
                <h2 style={{ fontSize: 19, fontWeight: 800 }}>Become a Drop Captain</h2>
                <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 2 }}>
                  Instead of 18 students walking to the gate, 1 verified captain collects &amp; hands off orders safely on their floor.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Select your floor</h3>
            <div className="chips" style={{ marginBottom: 16 }}>
              {['Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'].map((f) => (
                <button key={f} type="button" className={`chip ${floor === f ? 'active' : ''}`} onClick={() => setFloor(f)}>{f}</button>
              ))}
            </div>

            <div className="grid-3">
              <div className="card" style={{ background: 'var(--bg)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>Orders to collect</div>
                <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>6 bags</div>
              </div>
              <div className="card" style={{ background: 'var(--bg)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>Captain Reward</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--green)', marginTop: 4 }}>FREE fee</div>
              </div>
              <div className="card" style={{ background: 'var(--bg)' }}>
                <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700 }}>Bonus Points</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--orange)', marginTop: 4 }}>+50 pts</div>
              </div>
            </div>

            <button
              type="button"
              className={`btn ${enrolled ? 'btn-green' : 'btn-primary'} btn-full`}
              style={{ marginTop: 16 }}
              onClick={() => {
                setEnrolled(true);
                onToast(`Registered as Drop Captain for ${floor}!`);
              }}
            >
              {enrolled ? `Active Captain • ${floor} ✓` : `Volunteer as Captain for ${floor}`}
            </button>
          </div>
        </div>

        <aside className="card">
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Safety &amp; Handover Checklist</h3>
          {[
            { k: 'verify', t: 'Verify pickup code & sealed bag at Gate' },
            { k: 'alert', t: 'Notify roommates when orders reach floor' },
            { k: 'deliver', t: 'Support alternate collector if needed' },
          ].map((c) => (
            <button
              key={c.k}
              type="button"
              className="row-line"
              style={{ width: '100%', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', cursor: 'pointer', textAlign: 'left' }}
              onClick={() => setChecks((p) => ({ ...p, [c.k]: !p[c.k] }))}
            >
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>{c.t}</span>
              <CheckCircle2 size={18} color={checks[c.k] ? '#16803c' : '#9ca3af'} />
            </button>
          ))}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, fontSize: 12.5, color: 'var(--muted)' }}>
            <Gift size={15} color="#FC8019" /> Rewards apply per completed batch.
          </div>
        </aside>
      </div>
    </div>
  );
}

import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { DrovaLogo } from '../components/Brand';
import { DEMO_USER } from '../data/drovaData';

export default function WelcomeScreen({
  autoLogin,
  onToggleAutoLogin,
  onEnterDemo,
  onPhoneClick,
}) {
  return (
    <div className="welcome-page">
      <div className="welcome-card">
        <div className="welcome-media">
          <img src="/images/bright-biryani.jpg" alt="Biryani bowl" />
          <div style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(18,18,18,0.88)', padding: '7px 12px', borderRadius: 10, border: '1px solid #333' }}>
            <DrovaLogo size="sm" />
          </div>
          <span className="concept-chip" style={{ position: 'absolute', top: 18, right: 16, background: 'rgba(18,18,18,0.88)' }}>
            Concept prototype
          </span>
        </div>

        <div className="welcome-body">
          <div>
            <span className="hero-tag" style={{ background: 'var(--orange-tint)', color: 'var(--orange-bright)', display: 'inline-block' }}>
              HOSTEL GROUP DROP
            </span>
            <h1 style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
              Mess said no.
              <br />
              We said yes.
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-2)', marginTop: 10, lineHeight: 1.5 }}>
              Skip the mess, not your budget. Split delivery at {DEMO_USER.hostel}.
            </p>
          </div>

          <div className="card-sm" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--card-2)' }}>
            <div className="avatar-circle" style={{ width: 42, height: 42, background: 'var(--orange-bright)', border: 'none', color: '#fff' }}>R</div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700 }}>
                {DEMO_USER.name}, {DEMO_USER.hostel} ({DEMO_USER.floor})
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <MapPin size={11} color="#FC8019" />
                120 pts • 2-Drop streak • Rs 500 weekly budget
              </div>
            </div>
          </div>

          <button type="button" className="btn-orange btn-full" style={{ height: 48, fontSize: 15 }} onClick={onEnterDemo}>
            Continue as Demo Student <ArrowRight size={17} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>Auto-login next time</div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>Skip Welcome after Splash</div>
            </div>
            <button type="button" role="switch" aria-checked={autoLogin} className={`switch-btn ${autoLogin ? 'on' : ''}`} onClick={onToggleAutoLogin}>
              <span className="switch-knob" />
            </button>
          </div>

          <button
            type="button"
            style={{ border: 'none', background: 'transparent', color: 'var(--muted)', fontSize: 12, textDecoration: 'underline', cursor: 'pointer' }}
            onClick={onPhoneClick}
          >
            Login with phone (not available in demo)
          </button>

          <p style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center' }}>Demo mode • dummy data only</p>
        </div>
      </div>
    </div>
  );
}

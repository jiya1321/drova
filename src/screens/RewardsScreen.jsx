import React from 'react';
import { Copy, Share2, Tag, ArrowDownLeft, ArrowUpRight, Flame, Star } from 'lucide-react';
import SubHeader from '../components/SubHeader';
import { COUPONS, REWARD_HISTORY, DEMO_USER } from '../data/drovaData';

export default function RewardsScreen({
  points,
  streak,
  monthlySavings,
  badges,
  onCopyCode,
  onApplyCoupon,
  onNavigate,
  onBack,
}) {
  return (
    <div className="page-fade">
      <SubHeader title="Rewards" subtitle="Points, streaks, badges & coupons" onBack={onBack} />

      <div className="sub-grid-2">
        {/* Left */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderColor: 'var(--orange-border)' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Mess Radar Points
              </div>
              <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-0.03em' }}>{points} pts</div>
              <div style={{ display: 'flex', gap: 14, marginTop: 4, fontSize: 13, fontWeight: 700 }}>
                <span style={{ color: 'var(--orange-hover)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Flame size={14} /> {streak}-Drop streak
                </span>
                <span style={{ color: 'var(--green)' }}>Rs {monthlySavings} saved</span>
              </div>
            </div>
            <div style={{ width: 54, height: 54, borderRadius: 14, background: 'var(--orange-tint)', display: 'grid', placeItems: 'center' }}>
              <Star size={26} fill="#FC8019" color="#FC8019" />
            </div>
          </div>

          <section>
            <div className="sec-head">
              <h2 className="sec-title">Badges</h2>
              <span className="sec-sub">{badges.filter((b) => b.unlocked).length}/{badges.length} unlocked</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
              {badges.map((b) => (
                <div
                  key={b.id}
                  className="card-sm"
                  style={{
                    borderColor: b.unlocked ? 'var(--orange)' : 'var(--border)',
                    background: b.unlocked ? 'var(--orange-tint)' : 'var(--card-2)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 15, fontWeight: 800 }}>{b.name}</span>
                    <span style={{ fontSize: 11, fontWeight: 800, color: b.unlocked ? 'var(--green)' : 'var(--text-muted)' }}>
                      {b.unlocked ? 'Earned' : `${b.progress}%`}
                    </span>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>{b.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>History</h2>
            {REWARD_HISTORY.map((item) => (
              <div key={item.id} className="mess-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {item.positive ? <ArrowDownLeft size={16} color="#1B8E3E" /> : <ArrowUpRight size={16} color="#535665" />}
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.date}</div>
                  </div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 800, color: item.positive ? 'var(--green)' : 'var(--text)' }}>
                  {item.amount}
                </span>
              </div>
            ))}
          </section>
        </div>

        {/* Right Summary */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800 }}>Invite Friends</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              Share with Block C roommates and both get ₹30 credits.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', border: '1.5px dashed var(--orange)', borderRadius: 10, background: 'var(--orange-tint)', marginTop: 12 }}>
              <strong style={{ fontSize: 14, color: 'var(--orange-hover)', letterSpacing: '0.04em' }}>{DEMO_USER.referralCode}</strong>
              <button type="button" className="btn-orange" style={{ height: 32, padding: '0 12px', fontSize: 12 }} onClick={() => onCopyCode(DEMO_USER.referralCode)}>
                <Copy size={13} /> Copy
              </button>
            </div>
            <button type="button" className="btn-outline btn-full" style={{ marginTop: 10 }} onClick={() => onNavigate('invite')}>
              <Share2 size={14} /> View Invited Friends
            </button>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10 }}>Available Coupons</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {COUPONS.map((c) => (
                <div key={c.code} className="coupon-row">
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 5 }}>
                      <Tag size={13} color="#FC8019" /> {c.code}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{c.title}</div>
                  </div>
                  <button type="button" className="btn-outline" style={{ height: 30, fontSize: 11.5, padding: '0 10px' }} onClick={() => onApplyCoupon(c.code)}>
                    Apply
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

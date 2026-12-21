import React, { useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Share2,
  Download,
  Award,
  Trophy,
  Flame,
  Star,
  RotateCcw,
  QrCode,
  Tag,
} from 'lucide-react';
import {
  COUPONS,
  BADGES,
  REWARD_HISTORY,
  WEEKLY_MESS_CHART,
  INITIAL_LEADERBOARD,
  DEMO_USER,
} from '../data/drovaData';

export function OrdersScreen({ orders, onOpenPass, onReorder, onBack }) {
  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>My Orders</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>{orders.length} active &amp; past orders</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.map((o) => (
          <div key={o.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 800 }}>{o.restaurant}</span>
                <span className={`pill ${o.status === 'Collected' ? 'pill-green' : 'pill-orange'}`}>{o.status}</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 4 }}>
                {(o.items || []).map((i) => `${i.qty}× ${i.name}`).join(', ')}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>
                {o.id} • {o.date} • ₹{o.total}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-soft btn-sm" onClick={() => onOpenPass(o)}>
                <QrCode size={14} /> Gate Pass
              </button>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onReorder(o)}>
                <RotateCcw size={13} /> Reorder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RewardsScreen({ wallet, points, streak, savings, onCopy, onApplyCoupon, onNavigate, onBack }) {
  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Rewards &amp; Wallet</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>All offers below are proposed demo offers</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => onNavigate('refer')}>Refer &amp; Earn</button>
          <button type="button" className="btn btn-soft btn-sm" onClick={() => onNavigate('leaderboard')}>Leaderboard</button>
          <button type="button" className="btn btn-soft btn-sm" onClick={() => onNavigate('wrapped')}>Weekly Wrapped</button>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 20 }}>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Wallet Balance</div><div style={{ fontSize: 28, fontWeight: 800, color: 'var(--green)', marginTop: 4 }}>₹{wallet}</div></div>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>DROVA Points</div><div style={{ fontSize: 28, fontWeight: 800, color: 'var(--orange)', marginTop: 4 }}>{points}</div></div>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Current Streak</div><div style={{ fontSize: 28, fontWeight: 800, marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 5 }}><Flame size={22} color="#FC8019" /> {streak}</div></div>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Saved This Month</div><div style={{ fontSize: 28, fontWeight: 800, color: 'var(--green)', marginTop: 4 }}>₹{savings}</div></div>
      </div>

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="card">
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>Available coupons (Proposed demo offers)</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {COUPONS.map((c) => (
                <div key={c.code} className="coupon-card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Tag size={14} color="#FC8019" /> {c.code} — {c.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{c.desc}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button type="button" className="btn btn-soft btn-sm" onClick={() => onCopy(c.code)}>Copy</button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => onApplyCoupon(c.code)}>Apply</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>Reward history</h2>
            {REWARD_HISTORY.map((r) => (
              <div key={r.id} className="row-line">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{r.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{r.date}</div>
                </div>
                <strong style={{ color: r.positive ? 'var(--green)' : 'var(--text)' }}>{r.amount}</strong>
              </div>
            ))}
          </section>
        </div>

        <aside className="card">
          <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Award size={18} color="#FC8019" /> Earned badges
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {BADGES.map((b) => (
              <div key={b.id} className="card" style={{ padding: 12, background: b.unlocked ? 'var(--orange-tint)' : 'var(--bg)', borderColor: b.unlocked ? 'var(--orange-border)' : 'var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: 14 }}>{b.name}</strong>
                  <span className={`pill ${b.unlocked ? 'pill-green' : ''}`}>{b.unlocked ? 'Earned' : 'Locked'}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>{b.desc}</div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

export function ReferScreen({ onCopy, onToast, onBack }) {
  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Good food is better with friends.</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Proposed concept offers • Demo credits only</p>
          </div>
        </div>
      </div>

      <div className="split-layout">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span className="pill pill-orange" style={{ alignSelf: 'flex-start' }}>Proposed referral offer</span>
          <p style={{ fontSize: 15, color: 'var(--text-2)', lineHeight: 1.55 }}>
            Invite a roommate to join a Drop. Both of you receive <strong>₹30 in demo credits</strong> after their first completed Drop.
          </p>

          <div className="coupon-card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18 }}>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Your Referral Code</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--orange)', letterSpacing: '0.06em' }}>{DEMO_USER.referralCode}</div>
            </div>
            <button type="button" className="btn btn-primary" onClick={() => onCopy(DEMO_USER.referralCode)}>
              <Copy size={15} /> Copy code
            </button>
          </div>

          <button type="button" className="btn btn-outline btn-full" onClick={() => onToast('Referral invite shared (demo)!')}>
            <Share2 size={15} /> Share invite link
          </button>
        </div>

        <aside className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Extra reward milestone</h3>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)' }}>
            Invite <strong>3 friends</strong> and unlock an extra <strong>₹50</strong>.
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 }}>
            <span>Friends joined</span><span style={{ color: 'var(--green)' }}>3 / 3</span>
          </div>
          <div className="prog-bg"><div className="prog-fill green" style={{ width: '100%' }} /></div>
          <div className="row-line"><span>Ananya</span><span className="pill pill-green">Joined</span></div>
          <div className="row-line"><span>Kabir</span><span className="pill pill-green">Joined</span></div>
          <div className="row-line"><span>Mehak</span><span className="pill pill-green">Joined</span></div>
        </aside>
      </div>
    </div>
  );
}

export function LeaderboardScreen({ myPoints, onBack }) {
  const [period, setPeriod] = useState('Weekly');
  const mult = period === 'Monthly' ? 3 : 1;
  const rows = INITIAL_LEADERBOARD.map((r) => ({
    ...r,
    drops: r.drops * mult,
    saved: r.saved * mult,
    points: r.isMe ? myPoints * mult : r.points * mult,
  })).sort((a, b) => b.points - a.points);

  const top3 = rows.slice(0, 3);

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Squad Leaderboard</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Chitkara University • Hostel Block C</p>
          </div>
        </div>
        <div className="chips">
          {['Weekly', 'Monthly'].map((p) => (
            <button key={p} type="button" className={`chip ${period === p ? 'active' : ''}`} onClick={() => setPeriod(p)}>{p}</button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="podium">
        {[top3[1], top3[0], top3[2]].filter(Boolean).map((st, idx) => {
          const isFirst = idx === 1;
          const rankLabel = idx === 1 ? '#1' : idx === 0 ? '#2' : '#3';
          return (
            <div key={st.id} className={`podium-step ${isFirst ? 'first' : ''}`}>
              <Trophy size={isFirst ? 26 : 20} color={isFirst ? '#FC8019' : '#787a84'} style={{ margin: '0 auto 6px' }} />
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--muted)' }}>{rankLabel}</div>
              <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2 }}>{st.name}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--orange)' }}>{st.points} pts</div>
            </div>
          );
        })}
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 460 }}>
          <thead>
            <tr style={{ textAlign: 'left', fontSize: 12, color: 'var(--muted)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '10px 8px' }}>Rank</th>
              <th style={{ padding: '10px 8px' }}>Student</th>
              <th style={{ padding: '10px 8px' }}>Drops joined</th>
              <th style={{ padding: '10px 8px' }}>Money saved</th>
              <th style={{ padding: '10px 8px' }}>Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} style={{ background: r.isMe ? 'var(--orange-tint)' : 'transparent', borderBottom: '1px solid var(--border)', fontSize: 14 }}>
                <td style={{ padding: '12px 8px', fontWeight: 800 }}>#{i + 1}</td>
                <td style={{ padding: '12px 8px', fontWeight: 700 }}>{r.name} {r.isMe ? '(You)' : ''} <span style={{ color: 'var(--muted)', fontSize: 12 }}>{r.room}</span></td>
                <td style={{ padding: '12px 8px' }}>{r.drops}</td>
                <td style={{ padding: '12px 8px', color: 'var(--green)', fontWeight: 700 }}>₹{r.saved}</td>
                <td style={{ padding: '12px 8px', fontWeight: 800, color: 'var(--orange)' }}>{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MessReportScreen({ messMeals, onToast, onBack }) {
  const totalVotes = messMeals.reduce((s, m) => s + m.votes, 0);
  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Mess Report</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Aggregated ratings help hostels understand student food preferences</p>
          </div>
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onToast('Downloaded sample Mess Committee report (demo)!')}>
          <Download size={14} /> Download Report
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 18 }}>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Most liked meal</div><div style={{ fontSize: 22, fontWeight: 800, color: 'var(--green)', marginTop: 4 }}>Rajma Chawal</div><div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>4.2/5 avg</div></div>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Least liked meal</div><div style={{ fontSize: 22, fontWeight: 800, color: 'var(--red)', marginTop: 4 }}>Tinda, Roti, Dal</div><div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>1.8/5 avg</div></div>
        <div className="card"><div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 700 }}>Total votes</div><div style={{ fontSize: 22, fontWeight: 800, marginTop: 4 }}>{totalVotes}</div><div style={{ fontSize: 12.5, color: 'var(--text-2)' }}>Block C this week</div></div>
      </div>

      <div className="split-layout">
        <div className="card">
          <h2 style={{ fontSize: 17, fontWeight: 800 }}>Weekly meal rating chart</h2>
          <div className="bar-chart">
            {WEEKLY_MESS_CHART.map((w) => (
              <div key={w.day} className="bar-col">
                <span style={{ fontSize: 11, fontWeight: 700 }}>{w.rating}</span>
                <div className={`bar-fill ${w.rating < 2.5 ? 'high' : w.rating >= 4 ? 'good' : ''}`} style={{ height: `${(w.rating / 5) * 100}%` }} />
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>{w.day}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="card">
          <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>Student feedback</h3>
          {[
            { name: 'Ananya (C-208)', text: 'Rajma Chawal lunch was great, please keep the recipe.' },
            { name: 'Kabir (C-315)', text: 'Saturday Tinda gravy was too watery — most of Floor 3 skipped.' },
            { name: 'Mehak (C-109)', text: 'Poha breakfast is solid when served warm before 8:30 AM.' },
          ].map((f) => (
            <div key={f.name} className="row-line" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
              <strong style={{ fontSize: 13 }}>{f.name}</strong>
              <span style={{ fontSize: 12.5, color: 'var(--text-2)' }}>{f.text}</span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}

export function WrappedScreen({ savings, onToast, onBack }) {
  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Weekly Drop Wrapped</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Shareable summary card (demo export)</p>
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 540, margin: '0 auto', background: 'var(--orange)', color: '#fff', padding: 28, textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.9 }}>
          Your DROVA Week!
        </div>
        <h2 style={{ fontSize: 42, fontWeight: 800, marginTop: 8 }}>₹{savings} saved</h2>
        <p style={{ fontSize: 14.5, opacity: 0.92, marginTop: 4 }}>Chitkara University • Hostel Block C</p>

        <div className="grid-2" style={{ marginTop: 22, gap: 10, textAlign: 'left' }}>
          {[
            { k: 'Drops joined', v: '4 Drops' },
            { k: 'Meals ordered', v: '6 meals' },
            { k: 'Friends invited', v: '3 friends' },
            { k: 'Badges unlocked', v: '1 new badge' },
          ].map((x) => (
            <div key={x.k} style={{ background: 'rgba(255,255,255,0.18)', borderRadius: 12, padding: 12 }}>
              <div style={{ fontSize: 11.5, opacity: 0.9 }}>{x.k}</div>
              <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2 }}>{x.v}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 22, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-white" onClick={() => onToast('Summary link copied (demo share)!')}>
            <Share2 size={15} /> Share Summary
          </button>
          <button type="button" className="btn" style={{ background: 'rgba(0,0,0,0.22)', color: '#fff' }} onClick={() => onToast('Summary card downloaded (demo)!')}>
            <Download size={15} /> Download Summary
          </button>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--muted)' }}>
        <Star size={12} style={{ verticalAlign: -1 }} /> Simulated sample recap for prototype demonstration
      </div>
    </div>
  );
}

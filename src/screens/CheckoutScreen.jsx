import React, { useState } from 'react';
import { ArrowLeft, Tag, ShieldCheck } from 'lucide-react';
import { ALL_DISHES, COUPONS, calcDropFee } from '../data/drovaData';

export default function CheckoutScreen({
  user,
  cart,
  activeDrop,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onPlaceOrder,
  onBack,
}) {
  const [phone, setPhone] = useState(user.phone);
  const [payment, setPayment] = useState('UPI (Simulated)');

  const items = Object.entries(cart)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const d = ALL_DISHES.find((x) => x.id === id);
      return d ? { ...d, qty } : null;
    })
    .filter(Boolean);

  const itemTotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const taxes = Math.round(itemTotal * 0.05);
  const deliveryFee = calcDropFee(activeDrop.participants);
  const couponObj = COUPONS.find((c) => c.code === appliedCoupon);
  const discount = couponObj && itemTotal >= couponObj.minOrder ? couponObj.discount : 0;
  const total = Math.max(0, itemTotal + taxes + deliveryFee - discount);

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Checkout</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Simulated demo order — no real payments</p>
          </div>
        </div>
      </div>

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontSize: 16, fontWeight: 800 }}>Pickup Details</h2>
            <div className="field">
              <label>Hostel &amp; Block</label>
              <input className="input" readOnly value={`${user.university} — ${user.hostel}, Floor ${user.floor}`} />
            </div>
            <div className="field">
              <label>Phone number</label>
              <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ fontSize: 16, fontWeight: 800 }}>Payment Method (Simulated)</h2>
            {['UPI (Simulated)', 'DROVA Wallet (₹120)', 'Pay on Pickup'].map((m) => (
              <button
                key={m}
                type="button"
                className="row-line"
                style={{
                  border: `1px solid ${payment === m ? 'var(--orange)' : 'var(--border)'}`,
                  background: payment === m ? 'var(--orange-tint)' : 'var(--bg)',
                  borderRadius: 10,
                  padding: '11px 14px',
                  cursor: 'pointer',
                  fontWeight: 700,
                  color: 'var(--text)',
                }}
                onClick={() => setPayment(m)}
              >
                <span>{m}</span>
                <span style={{ color: 'var(--orange)' }}>{payment === m ? '●' : '○'}</span>
              </button>
            ))}
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Tag size={16} color="#FC8019" /> Apply proposed demo coupon
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {COUPONS.map((c) => {
                const ok = itemTotal >= c.minOrder;
                const active = appliedCoupon === c.code;
                return (
                  <div key={c.code} className="coupon-card" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderColor: active ? 'var(--green)' : undefined }}>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 800 }}>{c.code} — {c.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{ok ? c.desc : `Add ₹${c.minOrder - itemTotal} more`}</div>
                    </div>
                    {active ? (
                      <button type="button" className="btn btn-soft btn-sm" onClick={onRemoveCoupon}>Remove</button>
                    ) : (
                      <button type="button" className="btn btn-outline btn-sm" disabled={!ok} onClick={() => onApplyCoupon(c.code)}>Apply</button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="card">
          <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>Order Summary</h2>
          {items.map((i) => (
            <div key={i.id} className="bill-line">
              <span>{i.qty}× {i.name}</span>
              <strong>₹{i.price * i.qty}</strong>
            </div>
          ))}
          <div className="bill-line"><span>Taxes (5%)</span><span>₹{taxes}</span></div>
          <div className="bill-line">
            <span>Normal solo fee</span>
            <span style={{ textDecoration: deliveryFee < 40 ? 'line-through' : 'none' }}>₹40</span>
          </div>
          <div className="bill-line">
            <span>Current Drop fee</span>
            <strong style={{ color: 'var(--orange)' }}>₹{deliveryFee}</strong>
          </div>
          {discount > 0 && (
            <div className="bill-line" style={{ color: 'var(--green)', fontWeight: 700 }}>
              <span>Coupon ({appliedCoupon})</span><span>-₹{discount}</span>
            </div>
          )}
          <div className="bill-line total"><span>Total Payable</span><span>₹{total}</span></div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12, fontSize: 12, color: 'var(--text-2)', background: 'var(--orange-tint)', padding: 10, borderRadius: 10 }}>
            <ShieldCheck size={16} color="#FC8019" style={{ flexShrink: 0 }} />
            <span>Target not reached yet? You see the fee clearly here and can back out anytime.</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-full"
            style={{ marginTop: 14 }}
            onClick={() =>
              onPlaceOrder({
                id: 'DRV-4821',
                code: 'DRV-4821',
                date: 'Just now',
                restaurant: items[0]?.restaurantName || 'Campus Food Hub',
                items,
                total,
                payment,
                status: 'Restaurant preparing',
                gate: `${user.hostel} Main Gate`,
              })
            }
          >
            Place Demo Order • ₹{total}
          </button>
          <button type="button" className="btn btn-soft btn-full" style={{ marginTop: 8 }} onClick={onBack}>
            Back out
          </button>
        </aside>
      </div>
    </div>
  );
}

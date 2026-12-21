import React from 'react';
import { ArrowLeft, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import SafeImg from '../components/SafeImg';
import AddButton from '../components/AddButton';
import { ALL_DISHES, calcDropFee } from '../data/drovaData';

export default function CartScreen({ cart, onAdd, onDec, onRemove, activeDrop, appliedCoupon, couponDiscount, onBack, onCheckout, onBrowse }) {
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
  const total = Math.max(0, itemTotal + taxes + deliveryFee - couponDiscount);

  return (
    <div className="container fade-in">
      <div className="subhead">
        <div className="subhead-l">
          <button type="button" className="back-btn" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Your Cart</h1>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>Individual cart • Separate payment inside {activeDrop.name}</p>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 44 }}>
          <ShoppingBag size={42} color="#FC8019" style={{ margin: '0 auto' }} />
          <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 12 }}>Your cart is empty</h2>
          <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>Add food items to join the active hostel Drop.</p>
          <button type="button" className="btn btn-primary" style={{ marginTop: 18 }} onClick={onBrowse}>Browse Food</button>
        </div>
      ) : (
        <div className="split-layout">
          <div className="card">
            {items.map((item) => (
              <div key={item.id} className="row-line">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  <SafeImg src={item.image} alt={item.name} style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span className={`veg-dot ${item.isVeg ? '' : 'nonveg'}`} />
                      <span style={{ fontSize: 15, fontWeight: 700 }}>{item.name}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{item.restaurantName} • ₹{item.price}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <AddButton qty={item.qty} itemName={item.name} onAdd={() => onAdd(item.id)} onDecrement={() => onDec(item.id)} />
                  <strong style={{ minWidth: 46, textAlign: 'right' }}>₹{item.price * item.qty}</strong>
                  <button type="button" style={{ border: 'none', background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }} onClick={() => onRemove(item.id)} aria-label="Remove item">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            <button type="button" className="btn btn-soft btn-sm" style={{ marginTop: 14 }} onClick={onBrowse}>
              + Add more items
            </button>
          </div>

          <aside className="card">
            <h2 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10 }}>Bill details</h2>
            <div className="bill-line"><span>Item total</span><strong>₹{itemTotal}</strong></div>
            <div className="bill-line"><span>Taxes &amp; charges (5%)</span><span>₹{taxes}</span></div>
            <div className="bill-line">
              <span>Drop delivery fee ({activeDrop.participants} joined)</span>
              <strong style={{ color: 'var(--orange)' }}>₹{deliveryFee}</strong>
            </div>
            {couponDiscount > 0 && (
              <div className="bill-line" style={{ color: 'var(--green)', fontWeight: 700 }}>
                <span>Discount ({appliedCoupon})</span><span>-₹{couponDiscount}</span>
              </div>
            )}
            <div className="bill-line total"><span>Total payable</span><span>₹{total}</span></div>
            <button type="button" className="btn btn-primary btn-full" style={{ marginTop: 16 }} onClick={onCheckout}>
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

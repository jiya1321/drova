import React, { useState } from 'react';
import { MapPin, Building2, ArrowRight } from 'lucide-react';
import { UNIVERSITIES, HOSTEL_OPTIONS } from '../data/drovaData';

export default function HostelSelectScreen({
  initialUniversity,
  initialHostel,
  initialRoom = 'B-204',
  onContinue,
}) {
  const [university, setUniversity] = useState(initialUniversity || UNIVERSITIES[0]);
  const [selectedId, setSelectedId] = useState(initialHostel?.id || 'ibn');
  const [room, setRoom] = useState(initialRoom);

  const handleConfirm = (e) => {
    e.preventDefault();
    const base = HOSTEL_OPTIONS.find((h) => h.id === selectedId) || HOSTEL_OPTIONS[2];
    onContinue({
      hostel: { ...base, college: university },
      university,
      room: room.trim() || 'B-204',
    });
  };

  return (
    <div className="welcome-page">
      <form
        onSubmit={handleConfirm}
        className="card"
        style={{ width: '100%', maxWidth: 560, padding: '28px 26px', display: 'flex', flexDirection: 'column', gap: 18 }}
      >
        {/* Top Icon + Heading */}
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'var(--orange-tint)',
              border: '1px solid rgba(252,128,25,0.4)',
              display: 'inline-grid',
              placeItems: 'center',
              color: 'var(--orange-bright)',
              marginBottom: 12,
            }}
          >
            <Building2 size={22} />
          </div>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Select your Campus &amp; Hostel
          </h1>
          <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginTop: 6 }}>
            Drops, mess menus and pickup gates are personalized to your hostel.
          </p>
        </div>

        {/* University Dropdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="uni-select" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-2)' }}>
            University
          </label>
          <select
            id="uni-select"
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            style={{
              width: '100%',
              height: 44,
              borderRadius: 10,
              border: '1px solid var(--border-strong)',
              background: 'var(--card-2)',
              color: 'var(--text)',
              padding: '0 12px',
              fontSize: 14,
              outline: 'none',
            }}
          >
            {UNIVERSITIES.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>

        {/* Hostel Radio Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-2)' }}>
            Hostel
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {HOSTEL_OPTIONS.map((h) => {
              const active = selectedId === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedId(h.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 13px',
                    borderRadius: 12,
                    border: `1px solid ${active ? '#FC8019' : 'var(--border)'}`,
                    background: active ? 'var(--orange-tint)' : 'var(--card-2)',
                    color: 'var(--text)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 13.5, fontWeight: 700 }}>{h.name}</span>
                    <span
                      style={{
                        width: 15,
                        height: 15,
                        borderRadius: '50%',
                        border: `2px solid ${active ? '#FC8019' : '#666'}`,
                        background: active ? '#FC8019' : 'transparent',
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11.5, color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <MapPin size={11} color={active ? '#FC8019' : '#848484'} />
                    {h.gate}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Room Number */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="room-input" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-2)' }}>
            Room Number (Optional)
          </label>
          <input
            id="room-input"
            type="text"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            placeholder="e.g. B-204"
            style={{
              width: '100%',
              height: 44,
              borderRadius: 10,
              border: '1px solid var(--border-strong)',
              background: 'var(--card-2)',
              color: 'var(--text)',
              padding: '0 12px',
              fontSize: 14,
              outline: 'none',
            }}
          />
        </div>

        <button type="submit" className="btn-orange btn-full" style={{ height: 48, fontSize: 15 }}>
          Continue to DROVA <ArrowRight size={17} />
        </button>

        <p style={{ fontSize: 11.5, color: 'var(--muted)', textAlign: 'center' }}>
          Concept prototype. Sample hostels.
        </p>
      </form>
    </div>
  );
}

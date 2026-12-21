import React from 'react';

export default function AddButton({ qty = 0, onAdd, onDecrement, itemName }) {
  if (qty <= 0) {
    return (
      <button
        type="button"
        className="add-btn"
        onClick={(e) => {
          e.stopPropagation();
          onAdd();
        }}
        aria-label={`Add ${itemName}`}
      >
        + Add
      </button>
    );
  }
  return (
    <div className="qty-box" onClick={(e) => e.stopPropagation()}>
      <button type="button" onClick={onDecrement} aria-label={`Remove one ${itemName}`}>−</button>
      <span>{qty}</span>
      <button type="button" onClick={onAdd} aria-label={`Add one ${itemName}`}>+</button>
    </div>
  );
}

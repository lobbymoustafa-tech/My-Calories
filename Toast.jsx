import React, { useEffect } from 'react';

export default function Toast({ message, visible }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed',
      bottom: 90,
      left: '50%',
      transform: `translateX(-50%) translateY(${visible ? 0 : 20}px)`,
      opacity: visible ? 1 : 0,
      background: '#1A1A2E',
      color: '#fff',
      padding: '10px 22px',
      borderRadius: 'var(--radius-full)',
      fontSize: '14px',
      fontWeight: 600,
      zIndex: 9999,
      transition: 'opacity 0.25s ease, transform 0.25s ease',
      pointerEvents: 'none',
      boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
      whiteSpace: 'nowrap',
    }}>
      {message}
    </div>
  );
}

import React from 'react';

export default function ConfirmDialog({ visible, title, message, confirmLabel, cancelLabel, onConfirm, onCancel, danger }) {
  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    }}>
      {/* Backdrop */}
      <div
        onClick={onCancel}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Sheet */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 430,
        background: 'var(--card-bg)',
        borderRadius: '24px 24px 0 0',
        padding: '28px 24px calc(28px + env(safe-area-inset-bottom))',
        animation: 'slideUp 0.28s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}>
        {/* Handle */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border)', margin: '0 auto 24px' }} />

        {/* Icon */}
        <div style={{
          width: 64, height: 64, borderRadius: '50%', margin: '0 auto 16px',
          background: danger ? '#FDEDEC' : '#EAF2FF',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
        }}>
          {danger ? '⚠️' : 'ℹ️'}
        </div>

        {/* Text */}
        <h2 style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)', textAlign: 'center', marginBottom: 10 }}>
          {title}
        </h2>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 28 }}>
          {message}
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={onConfirm}
            style={{
              padding: '15px', borderRadius: 'var(--radius-full)', border: 'none',
              background: danger ? '#E74C3C' : 'var(--primary)',
              color: '#fff', fontSize: '15px', fontWeight: 700, cursor: 'pointer',
              boxShadow: danger ? '0 4px 16px rgba(231,76,60,0.3)' : 'var(--shadow-md)',
            }}
          >
            {confirmLabel}
          </button>
          <button
            onClick={onCancel}
            style={{
              padding: '14px', borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--border)', background: 'transparent',
              color: 'var(--text)', fontSize: '15px', fontWeight: 600, cursor: 'pointer',
            }}
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

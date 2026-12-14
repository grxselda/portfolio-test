import React from 'react';
import { useMaMart } from '../store/MaMartContext';

export default function ToastRegion() {
  const { toasts, dismissToast } = useMaMart();
  if (!toasts.length) return null;

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={`toast-item ${t.type === 'error' ? 'error' : ''}`}>
          <span style={{ flex: 1 }}>{t.message}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            {t.action && (
              <button
                type="button"
                className="btn btn-sm"
                style={{ background: '#ffffff', color: 'var(--brand-blue-dark)', minHeight: 32, padding: '0 10px' }}
                onClick={() => {
                  t.action.onClick();
                  dismissToast(t.id);
                }}
              >
                {t.action.label}
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm"
              style={{ background: 'rgba(255,255,255,0.16)', color: '#ffffff', minHeight: 32, padding: '0 10px' }}
              onClick={() => dismissToast(t.id)}
              aria-label="Tutup notifikasi"
            >
              Tutup
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

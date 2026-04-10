import React, { useState } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';

function Toggle({ value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} className="tap-feedback" style={{
      width: 46, height: 27, borderRadius: 14,
      background: value ? 'var(--primary)' : 'var(--border)',
      position: 'relative', cursor: 'pointer', transition: 'background 0.25s ease', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 2.5, left: value ? 21 : 2.5,
        width: 22, height: 22, borderRadius: '50%', background: '#fff',
        transition: 'left 0.25s ease', boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </div>
  );
}

function Row({ icon, label, subtitle, right, danger, onClick }) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 13, padding: '13px 20px',
      borderBottom: '1px solid var(--border)',
      cursor: onClick ? 'pointer' : 'default',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9,
        background: danger ? '#FDEDEC' : 'var(--bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: danger ? '#E74C3C' : 'var(--text)' }}>{label}</p>
        {subtitle && <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export default function Settings({ darkMode, setDarkMode, savedCount, lang, setLang, onClearSaved, onDeleteAccount, t }) {
  const [notifications, setNotifications] = useState(true);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const isRTL = lang === 'ar';
  const totalMeals = 750;

  const handleDeleteAccount = () => {
    setShowDeleteDialog(false);
    if (onDeleteAccount) onDeleteAccount();
  };

  return (
    <div className="screen-content" dir={isRTL ? 'rtl' : 'ltr'}>
      <div style={{ padding: '52px 20px 18px', background: 'var(--card-bg)', borderBottom: '1px solid var(--border)' }}>
        <h1 style={{ fontSize: 21, fontWeight: 800, letterSpacing: -0.3 }}>{t('settings')}</h1>
      </div>

      {/* Profile */}
      <div style={{ padding: '14px 20px' }}>
        <div style={{
          background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
          padding: '18px', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, var(--primary), #C0392B)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
          }}>👤</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 2 }}>{t('profileName')}</p>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{savedCount} {t('savedCount').toLowerCase()}</p>
          </div>
          <button style={{
            background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)', padding: '6px 13px',
            fontSize: '13px', fontWeight: 600, color: 'var(--text)', cursor: 'pointer',
          }}>Edit</button>
        </div>

        {/* Preferences */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', marginBottom: 14 }}>
          <p style={{ padding: '11px 20px 7px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {t('preferences')}
          </p>
          <Row icon="🌙" label={t('darkMode')} subtitle={t('darkModeSub')} right={<Toggle value={darkMode} onChange={setDarkMode} />} />
          <Row icon="🔔" label={t('notifications')} subtitle={t('notificationsSub')} right={<Toggle value={notifications} onChange={setNotifications} />} />

          {/* Language */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '13px 20px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>
              🌍
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{t('language')}</p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{t('languageSub')}</p>
            </div>
            <div style={{ display: 'flex', background: 'var(--bg)', borderRadius: 'var(--radius-md)', padding: 3, gap: 2 }}>
              {[['en', 'EN'], ['ar', 'عربي']].map(([code, label]) => (
                <button key={code} onClick={() => setLang(code)} style={{
                  padding: '5px 12px', borderRadius: 'calc(var(--radius-md) - 2px)',
                  border: 'none', background: lang === code ? 'var(--primary)' : 'transparent',
                  color: lang === code ? '#fff' : 'var(--text-muted)',
                  fontSize: '12px', fontWeight: 700, cursor: 'pointer', transition: 'var(--transition)',
                }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderBottom: 'none' }}>
            <Row icon="🍽️" label={t('dietaryPref')} subtitle={t('dietaryPrefSub')} right={
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--text-muted)' }}>
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            } />
          </div>
        </div>

        {/* Data */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', marginBottom: 14 }}>
          <p style={{ padding: '11px 20px 7px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Data
          </p>
          <div style={{ borderBottom: 'none' }}>
            <Row
              icon="🗑️"
              label={t('clearSaved')}
              subtitle={t('clearSavedSub')}
              danger
              onClick={() => { if (window.confirm(t('confirmClear'))) onClearSaved(); }}
            />
          </div>
        </div>

        {/* Account */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', marginBottom: 14 }}>
          <p style={{ padding: '11px 20px 7px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {t('account')}
          </p>
          <div style={{ borderBottom: 'none' }}>
            <Row
              icon="🚨"
              label={t('deleteAccount')}
              subtitle={t('deleteAccountSub')}
              danger
              onClick={() => setShowDeleteDialog(true)}
            />
          </div>
        </div>

        {/* About */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', marginBottom: 18 }}>
          <p style={{ padding: '11px 20px 7px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
            {t('about')}
          </p>
          <Row icon="ℹ️" label={t('aboutApp')} subtitle={t('aboutAppSub')} right={null} />
          <Row icon="⭐" label={t('rateUs')} subtitle={t('rateUsSub')} right={null} />
          <div style={{ borderBottom: 'none' }}>
            <Row icon="📧" label={t('support')} subtitle={t('supportSub')} right={null} />
          </div>
        </div>

        {/* Stats */}
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), #C0392B)',
          borderRadius: 'var(--radius-lg)', padding: '18px', color: '#fff', display: 'flex',
        }}>
          {[
            { label: t('totalMeals'), value: totalMeals },
            { label: t('savedCount'), value: savedCount },
            { label: t('categories'), value: 7 },
          ].map(({ label, value }, i) => (
            <div key={label} style={{ flex: 1, textAlign: 'center', borderRight: i < 2 ? '1px solid rgba(255,255,255,0.2)' : 'none' }}>
              <p style={{ fontSize: 22, fontWeight: 800 }}>{value}</p>
              <p style={{ fontSize: 10, opacity: 0.8, fontWeight: 500 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Account Dialog */}
      <ConfirmDialog
        visible={showDeleteDialog}
        title={t('deleteAccountTitle')}
        message={t('deleteAccountMsg')}
        confirmLabel={t('deleteAccountConfirm')}
        cancelLabel={t('cancel')}
        onConfirm={handleDeleteAccount}
        onCancel={() => setShowDeleteDialog(false)}
        danger
      />
    </div>
  );
}

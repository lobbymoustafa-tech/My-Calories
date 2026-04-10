import React from 'react';

const tabs = [
  { id: 'dashboard', labelKey: 'home', icon: HomeIcon },
  { id: 'discover',  labelKey: 'discover', icon: DiscoverIcon },
  { id: 'saved',     labelKey: 'saved', icon: SavedIcon },
  { id: 'settings',  labelKey: 'settings', icon: SettingsIcon },
];

function HomeIcon({ active }) {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9 21 9 15 12 15C15 15 15 21 15 21M9 21H15"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.12 : 0}/>
    </svg>
  );
}
function DiscoverIcon({ active }) {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
      <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      {active && <circle cx="11" cy="11" r="4" fill="currentColor" fillOpacity="0.18"/>}
    </svg>
  );
}
function SavedIcon({ active }) {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <path d="M19 21L12 16L5 21V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21Z"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.18 : 0}/>
    </svg>
  );
}
function SettingsIcon({ active }) {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.25 : 0}/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
        stroke="currentColor" strokeWidth="2"/>
    </svg>
  );
}

export default function BottomNav({ activeTab, onTabChange, t, lang }) {
  const isRTL = lang === 'ar';
  return (
    <nav dir={isRTL ? 'rtl' : 'ltr'} style={{
      position: 'relative', zIndex: 100,
      background: 'var(--card-bg)', borderTop: '1px solid var(--border)',
      height: 'var(--nav-height)', display: 'flex', alignItems: 'stretch',
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {tabs.map(({ id, labelKey, icon: Icon }) => {
        const active = activeTab === id;
        return (
          <button key={id} onClick={() => onTabChange(id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '3px', border: 'none', background: 'none', cursor: 'pointer',
            color: active ? 'var(--primary)' : 'var(--text-muted)', transition: 'var(--transition)',
            padding: '8px 4px', position: 'relative',
          }}>
            {active && (
              <span style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                width: 32, height: 3, borderRadius: '0 0 4px 4px', background: 'var(--primary)',
              }} />
            )}
            <Icon active={active} />
            <span style={{ fontSize: '10px', fontWeight: active ? 700 : 500 }}>
              {t ? t(labelKey) : labelKey}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

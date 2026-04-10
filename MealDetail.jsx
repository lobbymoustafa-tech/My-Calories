import React from 'react';
import Tag from '../components/Tag';

const ingredientsByCategory = {
  Breakfast: ["Fresh flatbread", "Za'atar mix", "Olive oil", "White cheese", "Fresh tomatoes", "Mint leaves"],
  'Main Dishes': ["Basmati rice", "Lamb or chicken", "Mixed spices (baharat)", "Onions", "Tomatoes", "Ghee", "Cardamom pods", "Cinnamon sticks"],
  Grilled: ["Marinated meat", "Garlic", "Lemon juice", "Cumin", "Paprika", "Fresh herbs", "Olive oil"],
  'Street Food': ["Flatbread or pita", "Spiced filling", "Garlic sauce (toum)", "Pickled vegetables", "Fresh herbs"],
  Vegetarian: ["Chickpeas or lentils", "Tahini paste", "Lemon juice", "Garlic", "Olive oil", "Fresh parsley", "Cumin"],
  Desserts: ["Semolina or shredded pastry", "Mozzarella or cream", "Sugar syrup", "Rose water", "Ghee", "Pistachios or walnuts"],
  Drinks: ["Fresh ingredients", "Water or milk", "Sugar", "Aromatics (cardamom, rose water)", "Ice"],
};

export default function MealDetail({ meal, onBack, isSaved, onSave, t, lang }) {
  if (!meal) return null;
  const ingredients = ingredientsByCategory[meal.category] || ingredientsByCategory['Main Dishes'];
  const isRTL = lang === 'ar';
  const isLight = meal.calories <= 300;

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="slide-up" style={{
      position: 'absolute', inset: 0, background: 'var(--bg)', zIndex: 200,
      display: 'flex', flexDirection: 'column', overflowY: 'auto',
    }}>
      {/* Banner */}
      <div style={{
        height: 270, flexShrink: 0,
        background: `linear-gradient(160deg, ${meal.gradient[0]}, ${meal.gradient[1]})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 90, position: 'relative',
      }}>
        {meal.emoji}
        {/* Top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '48px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} className="tap-feedback" style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
            width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer', backdropFilter: 'blur(8px)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d={isRTL ? "M5 12H19M19 12L12 19M19 12L12 5" : "M19 12H5M5 12L12 19M5 12L12 5"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button onClick={() => onSave(meal)} className="tap-feedback" style={{
            background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
            width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer', backdropFilter: 'blur(8px)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'}>
              <path d="M19 21L12 16L5 21V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Category badge */}
        <div style={{
          position: 'absolute', bottom: 14, left: 16,
          background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)',
          borderRadius: 'var(--radius-full)', padding: '4px 12px',
          color: '#fff', fontSize: '12px', fontWeight: 600,
        }}>
          {meal.category}
        </div>

        {/* Calorie badge */}
        <div style={{
          position: 'absolute', bottom: 14, right: 16,
          background: isLight ? 'rgba(39,174,96,0.85)' : 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          borderRadius: 'var(--radius-full)', padding: '4px 12px',
          color: '#fff', fontSize: '12px', fontWeight: 700,
        }}>
          {isLight ? `⚡ ${t('light')} · ` : ''}{meal.calories} {t('calories')}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, background: 'var(--bg)', borderRadius: '22px 22px 0 0', marginTop: -18, padding: '22px 20px 40px' }}>
        {/* Name */}
        <div style={{ marginBottom: 14 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: -0.5, color: 'var(--text)' }}>{meal.name}</h1>
          {meal.nameAr && <p style={{ fontSize: 17, color: 'var(--text-muted)', marginTop: 3, direction: 'rtl', textAlign: isRTL ? 'right' : 'left' }}>{meal.nameAr}</p>}
        </div>

        <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--text-muted)', marginBottom: 18 }}>{meal.description}</p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 22 }}>
          {meal.tags.map(tag => <Tag key={tag} label={tag} size="md" />)}
        </div>

        {/* Quick info */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 22 }}>
          {[
            { icon: '⏱️', label: t('prepTime'), value: meal.tags.includes('Quick') ? '< 20 min' : '30–60 min' },
            { icon: '💰', label: t('cost'), value: meal.tags.includes('Cheap') ? t('budget') : t('moderate') },
            { icon: '🔥', label: t('calories'), value: `${meal.calories} kcal` },
          ].map(({ icon, label, value }) => (
            <div key={label} style={{
              background: 'var(--card-bg)', borderRadius: 'var(--radius-md)', padding: '12px 8px',
              textAlign: 'center', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{icon}</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Ingredients */}
        <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-lg)', padding: '18px', border: '1px solid var(--border)', marginBottom: 24, boxShadow: 'var(--shadow-sm)' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, color: 'var(--text)' }}>{t('ingredients')}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {ingredients.map((ing, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: meal.gradient[0], flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--text)' }}>{ing}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="tap-feedback" onClick={() => onSave(meal)} style={{
            flex: 1, padding: '14px', borderRadius: 'var(--radius-full)',
            border: '2px solid var(--primary)', background: 'transparent',
            color: 'var(--primary)', fontSize: '14px', fontWeight: 700, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'}>
              <path d="M19 21L12 16L5 21V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {isSaved ? t('savedBang') : t('save')}
          </button>
          <button className="tap-feedback" style={{
            flex: 2, padding: '14px', borderRadius: 'var(--radius-full)', border: 'none',
            background: `linear-gradient(135deg, ${meal.gradient[0]}, ${meal.gradient[1]})`,
            color: '#fff', fontSize: '14px', fontWeight: 700, cursor: 'pointer', boxShadow: 'var(--shadow-md)',
          }}>
            {t('tryThis')}
          </button>
        </div>
      </div>
    </div>
  );
}

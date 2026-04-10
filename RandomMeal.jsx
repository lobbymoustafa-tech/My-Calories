import React, { useState } from 'react';
import { meals } from '../data/meals';

export default function RandomMeal({ onMealPress, savedMeals, onSaveMeal, t, lang }) {
  const [meal, setMeal] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const isRTL = lang === 'ar';

  const pick = () => {
    setSpinning(true);
    setMeal(null);
    setTimeout(() => {
      setMeal(meals[Math.floor(Math.random() * meals.length)]);
      setSpinning(false);
    }, 800);
  };

  const isSaved = meal && savedMeals.includes(meal.id);

  return (
    <div className="screen-content" dir={isRTL ? 'rtl' : 'ltr'} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      minHeight: '100%', padding: '52px 24px 24px',
      background: meal ? `linear-gradient(170deg, ${meal.gradient[0]}22, var(--bg) 50%)` : 'var(--bg)',
      transition: 'background 0.5s ease',
    }}>
      <h1 style={{ fontSize: 21, fontWeight: 800, letterSpacing: -0.3, marginBottom: 4, alignSelf: 'flex-start' }}>{t('randomTitle')}</h1>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 36, alignSelf: 'flex-start' }}>{t('randomDesc')}</p>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 300, aspectRatio: '3/4', borderRadius: 'var(--radius-lg)',
        background: meal ? `linear-gradient(140deg, ${meal.gradient[0]}, ${meal.gradient[1]})` : 'var(--card-bg)',
        border: meal ? 'none' : '2px dashed var(--border)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        boxShadow: meal ? 'var(--shadow-lg)' : 'none', transition: 'all 0.5s ease',
        position: 'relative', overflow: 'hidden', marginBottom: 26,
      }}>
        {spinning && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div style={{ fontSize: 60, animation: 'bounce 0.55s ease infinite' }}>🎲</div>
            <p style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Picking…</p>
          </div>
        )}
        {!spinning && !meal && (
          <div style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 60, marginBottom: 14 }}>🎲</div>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.5 }}>
              {t('randomDesc')}
            </p>
          </div>
        )}
        {!spinning && meal && (
          <div className="scale-in" style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'flex-end', width: '100%', height: '100%', padding: 22,
          }}>
            <div style={{ fontSize: 90, marginBottom: 'auto', marginTop: 36 }}>{meal.emoji}</div>
            <div style={{ textAlign: 'center', color: '#fff' }}>
              <p style={{ fontSize: 10, fontWeight: 700, opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 5 }}>{meal.category}</p>
              <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>{meal.name}</h2>
              {meal.nameAr && <p style={{ fontSize: 15, opacity: 0.8, marginBottom: 8 }}>{meal.nameAr}</p>}
              <p style={{ fontSize: 13, opacity: 0.75, lineHeight: 1.5 }}>{meal.description.slice(0, 75)}…</p>
              <p style={{ fontSize: 12, fontWeight: 700, opacity: 0.9, marginTop: 8 }}>🔥 {meal.calories} {t('calories')}</p>
            </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="tap-feedback" onClick={pick} style={{
          background: 'linear-gradient(135deg, var(--primary), #C0392B)', color: '#fff', border: 'none',
          borderRadius: 'var(--radius-full)', padding: '15px', fontSize: '15px', fontWeight: 700,
          cursor: 'pointer', boxShadow: 'var(--shadow-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
        }}>
          <span style={{ fontSize: 18 }}>🎲</span>
          {meal ? t('pickAnother') : t('pickForMe')}
        </button>

        {meal && (
          <>
            <button className="tap-feedback" onClick={() => onMealPress(meal)} style={{
              background: 'var(--card-bg)', color: 'var(--text)', border: '1.5px solid var(--border)',
              borderRadius: 'var(--radius-full)', padding: '13px', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
            }}>
              {t('viewRecipe')}
            </button>
            <button className="tap-feedback" onClick={() => onSaveMeal(meal)} style={{
              background: 'none', color: isSaved ? 'var(--primary)' : 'var(--text-muted)', border: 'none',
              fontSize: '13px', fontWeight: 600, cursor: 'pointer', padding: '6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'}>
                <path d="M19 21L12 16L5 21V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {isSaved ? t('savedMeal') : t('saveMeal')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { meals, categories } from '../data/meals';
import SearchBar from '../components/SearchBar';
import { FeaturedCard, HorizontalCard, MinimalCard, SkeletonCard } from '../components/FoodCard';

const PAGE_SIZE = 6;

export default function Dashboard({ onMealPress, savedMeals, onSaveMeal, onTabChange, t, lang }) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('default');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const isRTL = lang === 'ar';

  const popular = meals.filter(m => m.isPopular).slice(0, 10);
  const quick = meals.filter(m => m.tags.includes('Quick')).slice(0, 8);
  const traditional = meals.filter(m => m.category === 'Main Dishes' && m.tags.includes('Traditional')).slice(0, 8);

  const filtered = search
    ? meals.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        (m.nameAr && m.nameAr.includes(search)) ||
        m.description.toLowerCase().includes(search.toLowerCase())
      ).slice(0, 40)
    : null;

  const applySort = list => {
    if (sort === 'cal_asc') return [...list].sort((a, b) => a.calories - b.calories);
    if (sort === 'cal_desc') return [...list].sort((a, b) => b.calories - a.calories);
    if (sort === 'popular') return [...list].sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
    return list;
  };

  const categoryCat = cat => activeCategory === 'All' || cat === activeCategory;

  return (
    <div className="screen-content" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div style={{
        padding: '52px 20px 16px',
        background: 'linear-gradient(160deg, var(--primary) 0%, #C0392B 100%)',
        color: '#fff',
        marginBottom: 4,
      }}>
        <p style={{ fontSize: 13, fontWeight: 600, opacity: 0.82, marginBottom: 4 }}>{t('greeting')}</p>
        <h1 style={{ fontSize: 25, fontWeight: 800, letterSpacing: -0.5, marginBottom: 14 }}>{t('appName')}</h1>
        <SearchBar value={search} onChange={setSearch} placeholder={t('searchPlaceholder')} />
      </div>

      {/* Search results */}
      {filtered && (
        <div style={{ padding: '12px 20px 0' }} className="fade-in">
          <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 12 }}>
            {filtered.length} {t('results')}
          </p>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ fontWeight: 600 }}>{t('noResults')}</p>
              <p style={{ fontSize: 14, marginTop: 4 }}>{t('tryDifferent')}</p>
            </div>
          ) : (
            filtered.map(m => (
              <HorizontalCard key={m.id} meal={m} onPress={onMealPress} isSaved={savedMeals.includes(m.id)} onSave={onSaveMeal} t={t} />
            ))
          )}
        </div>
      )}

      {!filtered && (
        <>
          {/* Category Chips */}
          <div style={{ paddingTop: 14, paddingBottom: 4 }}>
            <div className="scroll-row" style={{ paddingBottom: 4 }}>
              {categories.map(cat => {
                const active = activeCategory === cat.name;
                return (
                  <button key={cat.name} className="tap-feedback" onClick={() => setActiveCategory(cat.name)} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 14px', borderRadius: 'var(--radius-full)', border: '1.5px solid',
                    borderColor: active ? 'var(--primary)' : 'var(--border)',
                    background: active ? 'var(--primary)' : 'var(--card-bg)',
                    color: active ? '#fff' : 'var(--text)',
                    fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'var(--transition)', whiteSpace: 'nowrap',
                  }}>
                    <span>{cat.emoji}</span>
                    <span>{lang === 'ar' ? cat.nameAr : cat.name}</span>
                  </button>
                );
              })}
              <button className="tap-feedback" onClick={() => onTabChange('random')} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
                borderRadius: 'var(--radius-full)', border: '1.5px solid transparent',
                background: 'linear-gradient(135deg, var(--primary), #C0392B)', color: '#fff',
                fontSize: '13px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
              }}>
                <span>🎲</span><span>{t('random')}</span>
              </button>
            </div>
          </div>

          {/* Sort bar */}
          <div style={{ padding: '10px 20px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, flexShrink: 0 }}>{t('sortBy')}:</span>
            {['default','cal_asc','cal_desc','popular'].map(s => (
              <button key={s} onClick={() => setSort(s)} style={{
                padding: '4px 10px', borderRadius: 'var(--radius-full)',
                border: '1.5px solid', borderColor: sort === s ? 'var(--primary)' : 'var(--border)',
                background: sort === s ? 'var(--primary)' : 'transparent',
                color: sort === s ? '#fff' : 'var(--text-muted)',
                fontSize: '11px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
              }}>
                {t(s === 'default' ? 'sortDefault' : s === 'cal_asc' ? 'sortCaloriesLow' : s === 'cal_desc' ? 'sortCaloriesHigh' : 'sortPopular')}
              </button>
            ))}
          </div>

          {/* Popular Meals */}
          <div style={{ marginTop: 18 }}>
            <div className="section-header">
              <span className="section-title">{t('popularMeals')}</span>
              <button className="section-link" onClick={() => onTabChange('discover')}>{t('seeAll')}</button>
            </div>
            <div className="scroll-row">
              {loading
                ? Array(4).fill(0).map((_, i) => <div key={i} style={{ width: 190 }}><SkeletonCard /></div>)
                : applySort(popular.filter(m => categoryCat(m.category))).map(m => (
                    <FeaturedCard key={m.id} meal={m} onPress={onMealPress} isSaved={savedMeals.includes(m.id)} onSave={onSaveMeal} t={t} />
                  ))
              }
            </div>
          </div>

          {/* Quick Bites */}
          <div style={{ marginTop: 22 }}>
            <div className="section-header">
              <span className="section-title">{t('quickBites')}</span>
              <button className="section-link" onClick={() => onTabChange('discover')}>{t('seeAll')}</button>
            </div>
            <div className="scroll-row">
              {loading
                ? Array(4).fill(0).map((_, i) => <div key={i} style={{ width: 165 }}><div className="skeleton" style={{ height: 58, borderRadius: 'var(--radius-md)' }} /></div>)
                : applySort(quick.filter(m => categoryCat(m.category))).map(m => (
                    <MinimalCard key={m.id} meal={m} onPress={onMealPress} />
                  ))
              }
            </div>
          </div>

          {/* Traditional Arabian */}
          <div style={{ marginTop: 22, paddingBottom: 8 }}>
            <div className="section-header">
              <span className="section-title">{t('traditionalArabian')}</span>
              <button className="section-link" onClick={() => onTabChange('discover')}>{t('seeAll')}</button>
            </div>
            <div style={{ padding: '0 20px' }}>
              {loading
                ? Array(3).fill(0).map((_, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, marginBottom: 10, background: 'var(--card-bg)', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                      <div className="skeleton" style={{ width: 80, height: 80 }} />
                      <div style={{ flex: 1, padding: '12px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div className="skeleton" style={{ height: 13, width: '60%', borderRadius: 6 }} />
                        <div className="skeleton" style={{ height: 10, width: '80%', borderRadius: 6 }} />
                      </div>
                    </div>
                  ))
                : applySort(traditional.filter(m => categoryCat(m.category))).map(m => (
                    <HorizontalCard key={m.id} meal={m} onPress={onMealPress} isSaved={savedMeals.includes(m.id)} onSave={onSaveMeal} t={t} />
                  ))
              }
            </div>
          </div>
        </>
      )}
    </div>
  );
}

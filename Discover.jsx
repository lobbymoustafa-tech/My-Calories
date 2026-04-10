import React, { useState, useMemo } from 'react';
import { meals, quickFilters } from '../data/meals';
import SearchBar from '../components/SearchBar';
import { VerticalCard } from '../components/FoodCard';

const PAGE_SIZE = 20;

export default function Discover({ onMealPress, savedMeals, onSaveMeal, t, lang }) {
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const isRTL = lang === 'ar';

  const toggleFilter = f => {
    setPage(1);
    setActiveFilters(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);
  };

  const filtered = useMemo(() => {
    let list = meals.filter(m => {
      const matchSearch = !search ||
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        (m.nameAr && m.nameAr.includes(search)) ||
        m.category.toLowerCase().includes(search.toLowerCase());

      const lowCal = activeFilters.includes('Low Cal');
      const otherFilters = activeFilters.filter(f => f !== 'Low Cal');

      const matchFilter = otherFilters.length === 0 || otherFilters.every(f => m.tags.includes(f));
      const matchLowCal = !lowCal || m.calories <= 300;

      return matchSearch && matchFilter && matchLowCal;
    });

    if (sort === 'cal_asc') list = list.sort((a, b) => a.calories - b.calories);
    else if (sort === 'cal_desc') list = list.sort((a, b) => b.calories - a.calories);
    else if (sort === 'popular') list = list.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));

    return list;
  }, [search, activeFilters, sort]);

  const displayed = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = displayed.length < filtered.length;

  const handleSearchChange = v => { setSearch(v); setPage(1); };

  return (
    <div className="screen-content" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div style={{
        padding: '52px 20px 12px',
        background: 'var(--card-bg)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <h1 style={{ fontSize: 21, fontWeight: 800, marginBottom: 10, letterSpacing: -0.3 }}>{t('discover')}</h1>
        <SearchBar value={search} onChange={handleSearchChange} placeholder={t('searchAll')} />

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 7, marginTop: 10, overflowX: 'auto', paddingBottom: 2 }}>
          {quickFilters.map(f => (
            <button key={f} className="tap-feedback" onClick={() => toggleFilter(f)} style={{
              padding: '5px 12px', borderRadius: 'var(--radius-full)', border: '1.5px solid',
              borderColor: activeFilters.includes(f) ? 'var(--primary)' : 'var(--border)',
              background: activeFilters.includes(f) ? 'var(--primary)' : 'transparent',
              color: activeFilters.includes(f) ? '#fff' : 'var(--text)',
              fontSize: '12px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
              transition: 'var(--transition)',
            }}>
              {f === 'Low Cal' ? t('lowCalFilter') : f}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, flexShrink: 0 }}>{t('sortBy')}:</span>
          {['default','cal_asc','cal_desc','popular'].map(s => (
            <button key={s} onClick={() => setSort(s)} style={{
              padding: '3px 9px', borderRadius: 'var(--radius-full)', border: '1.5px solid',
              borderColor: sort === s ? 'var(--primary)' : 'var(--border)',
              background: sort === s ? 'var(--primary)' : 'transparent',
              color: sort === s ? '#fff' : 'var(--text-muted)',
              fontSize: '11px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
            }}>
              {t(s === 'default' ? 'sortDefault' : s === 'cal_asc' ? 'sortCaloriesLow' : s === 'cal_desc' ? 'sortCaloriesHigh' : 'sortPopular')}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '12px 20px' }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, fontWeight: 500 }}>
          {filtered.length} {t('mealsFound')}
        </p>

        {filtered.length === 0 ? (
          <div className="fade-in" style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: 60, marginBottom: 14 }}>🍽️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>{t('noMealsFound')}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.5 }}>{t('adjustFilters')}</p>
            <button onClick={() => { setSearch(''); setActiveFilters([]); setPage(1); }} style={{
              marginTop: 18, background: 'var(--primary)', color: '#fff', border: 'none',
              borderRadius: 'var(--radius-full)', padding: '10px 24px', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
            }}>
              {t('clearFilters')}
            </button>
          </div>
        ) : (
          <>
            <div className="grid-2" style={{ padding: 0 }}>
              {displayed.map((m, i) => (
                <div key={m.id} className="fade-in" style={{ animationDelay: `${(i % PAGE_SIZE) * 0.03}s` }}>
                  <VerticalCard meal={m} onPress={onMealPress} isSaved={savedMeals.includes(m.id)} onSave={onSaveMeal} t={t} />
                </div>
              ))}
            </div>

            {hasMore && (
              <button className="tap-feedback" onClick={() => setPage(p => p + 1)} style={{
                display: 'block', width: '100%', marginTop: 20, padding: '13px',
                borderRadius: 'var(--radius-full)', border: '1.5px solid var(--border)',
                background: 'var(--card-bg)', color: 'var(--text)', fontSize: '14px',
                fontWeight: 600, cursor: 'pointer', boxShadow: 'var(--shadow-sm)',
              }}>
                {t('loadMore')} ({filtered.length - displayed.length} remaining)
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

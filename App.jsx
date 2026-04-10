import React, { useState, useEffect, useCallback, useRef } from 'react';
import './styles/design.css';
import { getT } from './data/translations';
import { useTheme } from './contexts/ThemeContext';

import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import PullToRefresh from './components/PullToRefresh';
import Onboarding from './screens/Onboarding';
import Dashboard from './screens/Dashboard';
import Discover from './screens/Discover';
import Saved from './screens/Saved';
import Settings from './screens/Settings';
import MealDetail from './screens/MealDetail';
import RandomMeal from './screens/RandomMeal';

const TABS = ['dashboard', 'discover', 'saved', 'settings', 'random'];

export default function App() {
  const { darkMode, setDarkMode } = useTheme();

  const [onboarded, setOnboarded] = useState(() => localStorage.getItem('wcie_onboarded') === 'true');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [lang, setLangState] = useState(() => localStorage.getItem('wcie_lang') || 'en');

  const [savedMeals, setSavedMeals] = useState(() => {
    try { return JSON.parse(localStorage.getItem('wcie_saved') || '[]'); } catch { return []; }
  });

  // Per-tab selected meal (preserves meal detail when switching tabs)
  const [tabMeals, setTabMeals] = useState({ dashboard: null, discover: null, saved: null, random: null });

  // Refresh counter per tab (incrementing triggers remount / reset in that tab)
  const [tabRefreshKeys, setTabRefreshKeys] = useState({ dashboard: 0, discover: 0, saved: 0, settings: 0, random: 0 });

  // Toast
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, visible: true });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, visible: false })), 2200);
  }, []);

  const t = getT(lang);

  // Persist saved meals
  useEffect(() => {
    localStorage.setItem('wcie_saved', JSON.stringify(savedMeals));
  }, [savedMeals]);

  // Persist language + RTL direction
  const setLang = (code) => {
    setLangState(code);
    localStorage.setItem('wcie_lang', code);
    document.documentElement.setAttribute('dir', code === 'ar' ? 'rtl' : 'ltr');
  };

  // Apply dir on mount
  useEffect(() => {
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }, []);

  const handleOnboarded = () => {
    localStorage.setItem('wcie_onboarded', 'true');
    setOnboarded(true);
  };

  const handleSaveMeal = (meal) => {
    setSavedMeals(prev => {
      const isSaved = prev.includes(meal.id);
      showToast(isSaved ? t('toastRemoved') : t('toastSaved'));
      return isSaved ? prev.filter(id => id !== meal.id) : [...prev, meal.id];
    });
  };

  const handleClearSaved = () => {
    setSavedMeals([]);
    showToast(t('toastCleared'));
  };

  // Delete Account: wipe all localStorage and reset to onboarding
  const handleDeleteAccount = () => {
    localStorage.clear();
    setSavedMeals([]);
    setLangState('en');
    setTabMeals({ dashboard: null, discover: null, saved: null, random: null });
    setActiveTab('dashboard');
    showToast(t('toastDeleted'));
    setTimeout(() => setOnboarded(false), 300);
  };

  // Tab switch: if tapping the active tab, reset it (scroll to top + close meal)
  const handleTabChange = (tab) => {
    if (tab === activeTab) {
      setTabMeals(prev => ({ ...prev, [tab]: null }));
      setTabRefreshKeys(prev => ({ ...prev, [tab]: prev[tab] + 1 }));
    } else {
      setActiveTab(tab);
    }
  };

  const handleMealPress = (meal, tab) => {
    setTabMeals(prev => ({ ...prev, [tab]: meal }));
  };

  const handleBack = (tab) => {
    setTabMeals(prev => ({ ...prev, [tab]: null }));
  };

  // Pull-to-refresh handler per tab
  const handleRefresh = useCallback(async (tab) => {
    await new Promise(r => setTimeout(r, 900));
    setTabRefreshKeys(prev => ({ ...prev, [tab]: prev[tab] + 1 }));
  }, []);

  if (!onboarded) {
    return (
      <div className="app-shell">
        <Onboarding onComplete={handleOnboarded} />
      </div>
    );
  }

  const screenProps = (tab) => ({
    onMealPress: (meal) => handleMealPress(meal, tab),
    savedMeals,
    onSaveMeal: handleSaveMeal,
    t,
    lang,
    key: tabRefreshKeys[tab],
  });

  return (
    <div className="app-shell">
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

        {TABS.map(tab => (
          <div
            key={tab}
            style={{
              display: activeTab === tab ? 'flex' : 'none',
              flex: 1,
              flexDirection: 'column',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Pull-to-refresh wraps all content-bearing tabs */}
            {tab !== 'settings' ? (
              <PullToRefresh onRefresh={() => handleRefresh(tab)}>
                {tab === 'dashboard' && (
                  <Dashboard {...screenProps(tab)} onTabChange={setActiveTab} />
                )}
                {tab === 'discover' && (
                  <Discover {...screenProps(tab)} />
                )}
                {tab === 'saved' && (
                  <Saved {...screenProps(tab)} onClearSaved={handleClearSaved} />
                )}
                {tab === 'random' && (
                  <RandomMeal {...screenProps(tab)} />
                )}
              </PullToRefresh>
            ) : (
              <Settings
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                lang={lang}
                setLang={setLang}
                savedCount={savedMeals.length}
                onClearSaved={handleClearSaved}
                onDeleteAccount={handleDeleteAccount}
                t={t}
              />
            )}

            {/* Per-tab MealDetail overlay */}
            {tabMeals[tab] && (
              <MealDetail
                meal={tabMeals[tab]}
                onBack={() => handleBack(tab)}
                isSaved={savedMeals.includes(tabMeals[tab].id)}
                onSave={handleSaveMeal}
                t={t}
                lang={lang}
              />
            )}
          </div>
        ))}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} t={t} lang={lang} />
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}

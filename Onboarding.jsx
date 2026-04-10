import React, { useState } from 'react';

const slides = [
  {
    emoji: '🍽️',
    title: 'What Can I Eat?',
    subtitle: 'Discover the best Arabian cuisine, from classic comfort food to hidden street gems.',
    bg: ['#E8734A', '#C0392B'],
  },
  {
    emoji: '⚡',
    title: 'Quick Decisions',
    subtitle: 'No more overthinking. Find meals by mood, budget, or time — instantly.',
    bg: ['#F39C12', '#D68910'],
  },
  {
    emoji: '🌟',
    title: 'Save Your Favorites',
    subtitle: 'Bookmark meals you love and build your personal collection of go-to dishes.',
    bg: ['#2C3E50', '#1A252F'],
  },
];

export default function Onboarding({ onComplete }) {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const next = () => {
    if (current < slides.length - 1) setCurrent(c => c + 1);
    else onComplete();
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: `linear-gradient(160deg, ${slide.bg[0]}, ${slide.bg[1]})`,
      transition: 'background 0.5s ease',
      padding: '60px 32px 48px',
      color: '#fff',
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <div
          className="scale-in"
          key={current}
          style={{
            fontSize: 96,
            width: 160,
            height: 160,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '40px',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          }}
        >
          {slide.emoji}
        </div>

        <div className="fade-in" key={`text-${current}`} style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12, letterSpacing: -0.5 }}>
            {slide.title}
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.6, opacity: 0.85, maxWidth: 280 }}>
            {slide.subtitle}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                borderRadius: 'var(--radius-full)',
                background: i === current ? '#fff' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button
          className="tap-feedback"
          onClick={next}
          style={{
            background: '#fff',
            color: slide.bg[0],
            border: 'none',
            borderRadius: 'var(--radius-full)',
            padding: '16px',
            fontSize: '16px',
            fontWeight: 700,
            cursor: 'pointer',
            width: '100%',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          {current < slides.length - 1 ? 'Continue' : 'Get Started'}
        </button>
        {current < slides.length - 1 && (
          <button
            onClick={onComplete}
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '15px',
              cursor: 'pointer',
              padding: '8px',
              fontWeight: 500,
            }}
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}

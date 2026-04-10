import React, { useRef, useState } from 'react';
import { useMotionValue, useTransform, animate } from 'framer-motion';

const THRESHOLD = 64;
const MAX_PULL = 90;
const RESISTANCE = 0.42;

export default function PullToRefresh({ onRefresh, children, disabled }) {
  const pullY = useMotionValue(0);
  const [status, setStatus] = useState('idle'); // idle | pulling | ready | refreshing

  const wrapperRef = useRef(null);
  const startY = useRef(0);
  const isActive = useRef(false);
  const pullYRef = useRef(0);

  const indicatorY = useTransform(pullY, v => v - 44);
  const indicatorOpacity = useTransform(pullY, [0, 30, THRESHOLD], [0, 0, 1]);
  const arrowRotation = useTransform(pullY, [0, THRESHOLD], [0, 180]);

  const getScrollEl = () => wrapperRef.current?.querySelector('.screen-content');

  const handleTouchStart = (e) => {
    if (disabled) return;
    const scrollEl = getScrollEl();
    if (scrollEl && scrollEl.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      isActive.current = false;
    }
  };

  const handleTouchMove = (e) => {
    if (disabled || status === 'refreshing') return;
    const scrollEl = getScrollEl();
    if (!scrollEl || scrollEl.scrollTop > 0) return;

    const dy = e.touches[0].clientY - startY.current;
    if (dy > 6) {
      isActive.current = true;
      e.preventDefault();
      const dist = Math.min(dy * RESISTANCE, MAX_PULL);
      pullYRef.current = dist;
      pullY.set(dist);
      setStatus(dist >= THRESHOLD ? 'ready' : 'pulling');
    }
  };

  const handleTouchEnd = async () => {
    if (!isActive.current) return;
    isActive.current = false;

    const dist = pullYRef.current;
    if (dist >= THRESHOLD) {
      setStatus('refreshing');
      await animate(pullY, 48, { duration: 0.15 });
      if (onRefresh) await onRefresh();
    }

    setStatus('idle');
    pullYRef.current = 0;
    await animate(pullY, 0, { duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] });
  };

  const isRefreshing = status === 'refreshing';

  return (
    <div
      ref={wrapperRef}
      style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* Pull indicator — uses motion values directly via inline style hack */}
      <PullIndicator pullY={pullY} indicatorY={indicatorY} indicatorOpacity={indicatorOpacity} arrowRotation={arrowRotation} isRefreshing={isRefreshing} status={status} />

      {/* Content wrapper — shifts down with pull */}
      <ContentWrapper pullY={pullY} status={status}>
        {children}
      </ContentWrapper>
    </div>
  );
}

// Separate component so we can use motion styles
function PullIndicator({ pullY, indicatorY, indicatorOpacity, arrowRotation, isRefreshing, status }) {
  const [y, setY] = React.useState(-44);
  const [opacity, setOpacity] = React.useState(0);
  const [rotation, setRotation] = React.useState(0);

  React.useEffect(() => {
    const unsubY = indicatorY.on('change', setY);
    const unsubO = indicatorOpacity.on('change', setOpacity);
    const unsubR = arrowRotation.on('change', setRotation);
    return () => { unsubY(); unsubO(); unsubR(); };
  }, []);

  return (
    <div style={{
      position: 'absolute',
      top: Math.max(-44, y),
      left: '50%',
      transform: 'translateX(-50%)',
      opacity,
      zIndex: 30,
      pointerEvents: 'none',
      transition: status === 'idle' ? 'top 0.36s ease' : 'none',
    }}>
      <div style={{
        width: 38, height: 38,
        background: 'var(--card-bg)',
        borderRadius: '50%',
        boxShadow: '0 2px 14px rgba(0,0,0,0.14)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {isRefreshing ? (
          <div style={{
            width: 17, height: 17,
            border: '2.5px solid var(--border)',
            borderTopColor: 'var(--primary)',
            borderRadius: '50%',
            animation: 'spin 0.65s linear infinite',
          }} />
        ) : (
          <svg
            width="15" height="15" viewBox="0 0 24 24" fill="none"
            style={{ color: 'var(--primary)', transform: `rotate(${rotation}deg)`, transition: status === 'idle' ? 'transform 0.3s ease' : 'none' }}
          >
            <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

function ContentWrapper({ pullY, status, children }) {
  const [y, setY] = React.useState(0);
  React.useEffect(() => {
    const unsub = pullY.on('change', setY);
    return unsub;
  }, []);
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden',
      transform: `translateY(${y}px)`,
      transition: status === 'idle' ? 'transform 0.36s cubic-bezier(0.25,0.46,0.45,0.94)' : 'none',
    }}>
      {children}
    </div>
  );
}

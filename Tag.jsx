import React from 'react';

const tagColors = {
  Quick: { bg: '#FFF3E0', text: '#E65100' },
  Healthy: { bg: '#E8F5E9', text: '#1B5E20' },
  Cheap: { bg: '#E3F2FD', text: '#0D47A1' },
  Traditional: { bg: '#F3E5F5', text: '#4A148C' },
  Vegan: { bg: '#E8F5E9', text: '#2E7D32' },
  Vegetarian: { bg: '#F1F8E9', text: '#33691E' },
  Protein: { bg: '#FCE4EC', text: '#880E4F' },
  Sweet: { bg: '#FFF8E1', text: '#F57F17' },
  Spiced: { bg: '#FBE9E7', text: '#BF360C' },
  Festive: { bg: '#E8EAF6', text: '#1A237E' },
  Hot: { bg: '#FFF3E0', text: '#E65100' },
  Cold: { bg: '#E3F2FD', text: '#0D47A1' },
  Popular: { bg: '#FCE4EC', text: '#880E4F' },
  Seasonal: { bg: '#F3E5F5', text: '#6A1B9A' },
  Warm: { bg: '#FFF3E0', text: '#E65100' },
};

export default function Tag({ label, size = 'sm' }) {
  const colors = tagColors[label] || { bg: '#F5F5F5', text: '#666' };
  return (
    <span style={{
      background: colors.bg,
      color: colors.text,
      fontSize: size === 'sm' ? '11px' : '13px',
      fontWeight: 600,
      padding: size === 'sm' ? '3px 8px' : '5px 12px',
      borderRadius: 'var(--radius-full)',
      whiteSpace: 'nowrap',
    }}>
      {label}
    </span>
  );
}

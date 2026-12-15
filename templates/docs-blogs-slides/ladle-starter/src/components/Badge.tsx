import React from 'react';

export interface BadgeProps {
  text: string;
  tone?: 'neutral' | 'success' | 'warning';
}

const TONE_MAP: Record<NonNullable<BadgeProps['tone']>, React.CSSProperties> = {
  neutral: { backgroundColor: '#f4f4f5', color: '#27272a', border: '1px solid #e4e4e7' },
  success: { backgroundColor: '#dcfce7', color: '#166534', border: '1px solid #bbf7d0' },
  warning: { backgroundColor: '#fef3c7', color: '#92400e', border: '1px solid #fde68a' },
};

export function Badge({ text, tone = 'neutral' }: BadgeProps) {
  return (
    <span
      style={{
        ...TONE_MAP[tone],
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.2rem 0.6rem',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
      }}
    >
      {text}
    </span>
  );
}

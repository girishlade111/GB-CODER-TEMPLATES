import React from 'react';

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  onClick?: () => void;
}

const VARIANT_STYLES: Record<NonNullable<ButtonProps['variant']>, React.CSSProperties> = {
  primary: { backgroundColor: '#18181b', color: '#ffffff', border: '1px solid #18181b' },
  secondary: { backgroundColor: '#ffffff', color: '#18181b', border: '1px solid #d4d4d8' },
  danger: { backgroundColor: '#dc2626', color: '#ffffff', border: '1px solid #dc2626' },
};

export function Button({
  label,
  variant = 'primary',
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        ...VARIANT_STYLES[variant],
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem',
        fontWeight: 600,
        fontSize: '0.875rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
      }}
    >
      {label}
    </button>
  );
}

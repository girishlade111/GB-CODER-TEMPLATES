import type { Story } from '@ladle/react';
import { Badge } from './Badge';
import { Button } from './Button';

export const StatusBadges: Story = () => (
  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
    <Badge text="Experimental" tone="neutral" />
    <Badge text="Verified" tone="success" />
    <Badge text="Needs Review" tone="warning" />
  </div>
);

export const ReleaseCard: Story = () => (
  <section
    style={{
      maxWidth: '360px',
      padding: '1.25rem',
      border: '1px solid #e4e4e7',
      borderRadius: '0.75rem',
      fontFamily: 'system-ui, sans-serif',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <strong>Component Kit</strong>
      <Badge text="Verified" tone="success" />
    </div>
    <p style={{ color: '#52525b', fontSize: '0.875rem', margin: '0.75rem 0 1rem' }}>
      Isolated React stories with interactive Ladle controls and fast Vite HMR.
    </p>
    <Button label="Open Preview" variant="primary" />
  </section>
);

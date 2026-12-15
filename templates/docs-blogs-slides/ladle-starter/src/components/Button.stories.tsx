import type { Story } from '@ladle/react';
import { Button, type ButtonProps } from './Button';

export const Variants: Story = () => (
  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
    <Button label="Publish Docs" variant="primary" />
    <Button label="Save Draft" variant="secondary" />
    <Button label="Delete Entry" variant="danger" />
    <Button label="Disabled" disabled />
  </div>
);

export const Interactive: Story<ButtonProps> = ({ label, variant, disabled }) => (
  <Button label={label} variant={variant} disabled={disabled} />
);

Interactive.args = {
  label: 'Click action',
  variant: 'primary',
  disabled: false,
};

Interactive.argTypes = {
  variant: {
    options: ['primary', 'secondary', 'danger'],
    control: { type: 'radio' },
  },
};

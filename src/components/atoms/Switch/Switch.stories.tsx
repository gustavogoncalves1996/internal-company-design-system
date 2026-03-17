import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Atoms/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: { label: 'Notificações' },
};

export const Ativado: Story = {
  args: { label: 'Dark mode', defaultChecked: true },
};

export const Pequeno: Story = {
  args: { label: 'Modo compacto', size: 'sm' },
};

export const Grande: Story = {
  args: { label: 'Ativar recurso', size: 'lg' },
};

export const Desabilitado: Story = {
  args: { label: 'Indisponível', disabled: true },
};

export const Controlado: Story = {
  render: function ControlledSwitch() {
    const [checked, setChecked] = useState(false);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <Switch label="Toggle controlado" checked={checked} onChange={setChecked} />
        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          Estado: {checked ? 'Ligado ✅' : 'Desligado ❌'}
        </span>
      </div>
    );
  },
};

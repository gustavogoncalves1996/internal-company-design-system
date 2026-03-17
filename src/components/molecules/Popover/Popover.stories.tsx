import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Popover } from './Popover';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof Popover> = {
  title: 'Molecules/Popover',
  component: Popover,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
  decorators: [
    (Story) => <div style={{ padding: 100, display: 'flex', justifyContent: 'center' }}><Story /></div>,
  ],
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  args: {
    trigger: <Button>Abrir Popover</Button>,
    children: (
      <div style={{ padding: 16, maxWidth: 220 }}>
        <strong>Informação</strong>
        <p style={{ margin: '8px 0 0', fontSize: '0.875rem', color: '#6b7280' }}>
          Conteúdo adicional exibido ao clicar no trigger.
        </p>
      </div>
    ),
    placement: 'bottom',
  },
};

export const Cima: Story = {
  args: {
    trigger: <Button variant="secondary">Acima</Button>,
    children: <div style={{ padding: 16 }}>Popover acima</div>,
    placement: 'top',
  },
};

export const Esquerda: Story = {
  args: {
    trigger: <Button variant="outline">Esquerda</Button>,
    children: <div style={{ padding: 16 }}>Popover à esquerda</div>,
    placement: 'left',
  },
};

export const Direita: Story = {
  args: {
    trigger: <Button variant="ghost">Direita</Button>,
    children: <div style={{ padding: 16 }}>Popover à direita</div>,
    placement: 'right',
  },
};

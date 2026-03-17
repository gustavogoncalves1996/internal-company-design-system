import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './Toast';

/* Helper component that triggers a toast */
const ToastTrigger: React.FC<{
  variant: 'success' | 'error' | 'warning' | 'info';
  title: string;
  description?: string;
  duration?: number;
}> = ({ variant, title, description, duration }) => {
  const { toast } = useToast();
  return (
    <button
      onClick={() => toast({ variant, title, description, duration })}
      style={{
        padding: '10px 20px',
        borderRadius: 8,
        border: 'none',
        background: '#6366F1',
        color: '#fff',
        cursor: 'pointer',
        fontWeight: 500,
      }}
    >
      Disparar Toast ({variant})
    </button>
  );
};

const meta: Meta = {
  title: 'Organisms/Toast',
  tags: ['autodocs'],
  decorators: [
    (Story) =>
      React.createElement(
        ToastProvider,
        { position: 'top-right' } as any,
        React.createElement(Story)
      ),
  ],
  argTypes: {
    variant: { control: 'select', options: ['success', 'error', 'warning', 'info'] },
    title: { control: 'text' },
    description: { control: 'text' },
    duration: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj;

export const Success: Story = {
  render: () =>
    React.createElement(ToastTrigger, {
      variant: 'success',
      title: 'Pedido criado com sucesso!',
      description: 'Código #12345',
    }),
};

export const Error: Story = {
  render: () =>
    React.createElement(ToastTrigger, {
      variant: 'error',
      title: 'Falha ao processar pagamento',
      description: 'Tente novamente em alguns instantes.',
    }),
};

export const Warning: Story = {
  render: () =>
    React.createElement(ToastTrigger, {
      variant: 'warning',
      title: 'Estoque baixo',
      description: 'Apenas 3 unidades restantes.',
    }),
};

export const Info: Story = {
  render: () =>
    React.createElement(ToastTrigger, {
      variant: 'info',
      title: 'Nova atualização disponível',
    }),
};

export const Persistent: Story = {
  render: () =>
    React.createElement(ToastTrigger, {
      variant: 'info',
      title: 'Toast persistente',
      description: 'Este não fecha automaticamente.',
      duration: 0,
    }),
};

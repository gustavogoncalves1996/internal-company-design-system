import type { Meta, StoryObj } from '@storybook/react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'Atoms/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  argTypes: {
    status: {
      control: 'select',
      options: [
        'pending', 'processing', 'paid', 'shipped', 'delivered',
        'completed', 'cancelled', 'refunded',
        'service-completed', 'service-in-progress', 'service-scheduled',
      ],
    },
    label: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    showDot: { control: 'boolean' },
    pulse: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof StatusBadge>;

export const Pendente: Story = {
  args: { status: 'pending' },
};

export const Processando: Story = {
  args: { status: 'processing', pulse: true },
};

export const Pago: Story = {
  args: { status: 'paid' },
};

export const Enviado: Story = {
  args: { status: 'shipped' },
};

export const Entregue: Story = {
  args: { status: 'delivered' },
};

export const Concluido: Story = {
  args: { status: 'completed' },
};

export const Cancelado: Story = {
  args: { status: 'cancelled' },
};

export const Reembolsado: Story = {
  args: { status: 'refunded' },
};

export const ServicoEmAndamento: Story = {
  args: { status: 'service-in-progress', pulse: true },
};

export const ServicoAgendado: Story = {
  args: { status: 'service-scheduled' },
};

export const LabelCustom: Story = {
  args: { status: 'paid', label: 'Pagamento confirmado ✓' },
};

export const SemDot: Story = {
  args: { status: 'delivered', showDot: false },
};

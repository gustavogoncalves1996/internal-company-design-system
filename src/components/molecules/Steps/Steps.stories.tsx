import type { Meta, StoryObj } from '@storybook/react';
import { Steps } from './Steps';

const meta: Meta<typeof Steps> = {
  title: 'Molecules/Steps',
  component: Steps,
  tags: ['autodocs'],
  argTypes: {
    currentStep: { control: 'number' },
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};

export default meta;
type Story = StoryObj<typeof Steps>;

const checkoutSteps = [
  { label: 'Carrinho', description: 'Revise seus itens' },
  { label: 'Entrega', description: 'Endereço de entrega' },
  { label: 'Pagamento', description: 'Dados de pagamento' },
  { label: 'Confirmação', description: 'Revise e confirme' },
];

export const PrimeiroStep: Story = {
  args: { items: checkoutSteps, currentStep: 0 },
};

export const SegundoStep: Story = {
  args: { items: checkoutSteps, currentStep: 1 },
};

export const TerceiroStep: Story = {
  args: { items: checkoutSteps, currentStep: 2 },
};

export const Concluido: Story = {
  args: { items: checkoutSteps, currentStep: 4 },
};

export const Vertical: Story = {
  args: { items: checkoutSteps, currentStep: 1, orientation: 'vertical' },
};

export const Pequeno: Story = {
  args: { items: checkoutSteps, currentStep: 2, size: 'sm' },
};

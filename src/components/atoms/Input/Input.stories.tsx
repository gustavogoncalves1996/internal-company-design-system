import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    helperText: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'tel', 'url'] },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Nome completo',
    placeholder: 'Digite seu nome',
    size: 'md',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Email',
    placeholder: 'seu@email.com',
    helperText: 'Nunca compartilharemos seu e-mail.',
    type: 'email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Senha',
    type: 'password',
    error: 'A senha deve ter pelo menos 8 caracteres.',
  },
};

export const Small: Story = {
  args: { label: 'Buscar', size: 'sm', placeholder: 'Pesquisar...' },
};

export const Large: Story = {
  args: { label: 'Endereço', size: 'lg', placeholder: 'Rua, número, bairro' },
};

export const FullWidth: Story = {
  args: {
    label: 'Descrição',
    fullWidth: true,
    placeholder: 'Texto completo...',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Campo desabilitado',
    disabled: true,
    value: 'Valor fixo',
  },
};

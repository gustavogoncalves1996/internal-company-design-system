import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from './FormField';

const meta: Meta<typeof FormField> = {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    error: { control: 'text' },
    helperText: { control: 'text' },
    required: { control: 'boolean' },
    showSuccess: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  args: {
    label: 'Nome',
    name: 'nome',
    children: <input type="text" placeholder="Seu nome" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const Obrigatorio: Story = {
  args: {
    label: 'Email',
    name: 'email',
    required: true,
    children: <input type="email" placeholder="seu@email.com" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const ComErro: Story = {
  args: {
    label: 'Senha',
    name: 'senha',
    required: true,
    error: 'Mínimo de 8 caracteres.',
    touched: true,
    children: <input type="password" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ef4444', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const Sucesso: Story = {
  args: {
    label: 'Email',
    name: 'email',
    touched: true,
    showSuccess: true,
    children: <input type="email" defaultValue="joao@email.com" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #22c55e', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const ComHelperText: Story = {
  args: {
    label: 'CPF',
    name: 'cpf',
    helperText: 'Somente números.',
    children: <input type="text" placeholder="000.000.000-00" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const ComContador: Story = {
  args: {
    label: 'Bio',
    name: 'bio',
    charCount: { current: 45, max: 200 },
    children: <textarea defaultValue="Desenvolvedor apaixonado por design systems." style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem', resize: 'vertical' }} />,
  },
};

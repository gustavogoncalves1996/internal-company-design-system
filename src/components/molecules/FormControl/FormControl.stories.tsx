import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FormControl } from './FormControl';

const meta: Meta<typeof FormControl> = {
  title: 'Molecules/FormControl',
  component: FormControl,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    required: { control: 'boolean' },
    error: { control: 'text' },
    helperText: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FormControl>;

export const Default: Story = {
  args: {
    label: 'Nome completo',
    htmlFor: 'nome',
    children: <input id="nome" type="text" placeholder="Digite seu nome" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const Obrigatorio: Story = {
  args: {
    label: 'Email',
    htmlFor: 'email',
    required: true,
    children: <input id="email" type="email" placeholder="seu@email.com" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const ComErro: Story = {
  args: {
    label: 'Senha',
    htmlFor: 'senha',
    required: true,
    error: 'A senha deve ter pelo menos 8 caracteres.',
    children: <input id="senha" type="password" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #ef4444', width: '100%', fontSize: '0.875rem' }} />,
  },
};

export const ComHelperText: Story = {
  args: {
    label: 'CPF',
    htmlFor: 'cpf',
    helperText: 'Somente números, sem pontos ou traços.',
    children: <input id="cpf" type="text" placeholder="00000000000" style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid #d1d5db', width: '100%', fontSize: '0.875rem' }} />,
  },
};

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';

const meta: Meta<typeof Dropdown> = {
  title: 'Molecules/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    searchable: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const paises = [
  { value: 'br', label: 'Brasil' },
  { value: 'us', label: 'Estados Unidos' },
  { value: 'pt', label: 'Portugal' },
  { value: 'es', label: 'Espanha' },
  { value: 'fr', label: 'França' },
  { value: 'de', label: 'Alemanha' },
  { value: 'jp', label: 'Japão' },
];

export const Default: Story = {
  args: {
    label: 'País',
    options: paises,
    placeholder: 'Selecione...',
  },
};

export const ComValorInicial: Story = {
  args: {
    label: 'País',
    options: paises,
    defaultValue: 'br',
  },
};

export const Pesquisavel: Story = {
  args: {
    label: 'Buscar país',
    options: paises,
    searchable: true,
    placeholder: 'Digite para buscar...',
  },
};

export const ComErro: Story = {
  args: {
    label: 'País',
    options: paises,
    error: 'Selecione um país.',
  },
};

export const Desabilitado: Story = {
  args: {
    label: 'País',
    options: paises,
    disabled: true,
    defaultValue: 'br',
  },
};

export const FullWidth: Story = {
  args: {
    label: 'País',
    options: paises,
    fullWidth: true,
  },
};

export const ComOpcaoDesabilitada: Story = {
  args: {
    label: 'País',
    options: [
      ...paises,
      { value: 'cu', label: 'Cuba (indisponível)', disabled: true },
    ],
  },
};

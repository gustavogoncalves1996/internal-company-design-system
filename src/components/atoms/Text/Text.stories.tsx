import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    as: { control: 'select', options: ['p', 'span', 'strong', 'em', 'small', 'label', 'legend', 'div'] },
    size: { control: 'select', options: ['text-xl', 'text-lg', 'text-md', 'text-sm', 'text-xs'] },
    weight: { control: 'select', options: ['thin', 'light', 'normal', 'medium', 'semibold', 'bold'] },
    align: { control: 'select', options: ['left', 'center', 'right', 'justify'] },
    color: { control: 'color' },
    truncate: { control: 'number' },
    muted: { control: 'boolean' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'Este é um parágrafo de exemplo usando o componente Text do design system.',
    size: 'text-md',
  },
};

export const TextXL: Story = {
  args: { children: 'Texto extra-grande (text-xl)', size: 'text-xl' },
};

export const TextSmall: Story = {
  args: { children: 'Texto pequeno (text-sm)', size: 'text-sm' },
};

export const Bold: Story = {
  args: { children: 'Texto em negrito', weight: 'bold', size: 'text-lg' },
};

export const Muted: Story = {
  args: { children: 'Texto secundário (muted)', muted: true },
};

export const Centralizado: Story = {
  args: { children: 'Texto centralizado', align: 'center', size: 'text-lg' },
};

export const Truncado: Story = {
  args: {
    children: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    truncate: 2,
    style: { maxWidth: 300 },
  },
};

export const ComoSpan: Story = {
  args: { as: 'span', children: 'Renderizado como <span>', size: 'text-sm' },
};

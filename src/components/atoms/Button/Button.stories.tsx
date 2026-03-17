import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger', 'link'],
      description: 'Visual style variant',
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Button size',
    },
    isDisabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    children: 'Botão Primário',
  },
};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Secundário' },
};

export const Outline: Story = {
  args: { variant: 'outline', children: 'Outline' },
};

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Ghost' },
};

export const Danger: Story = {
  args: { variant: 'danger', children: 'Excluir' },
};

export const Link: Story = {
  args: { variant: 'link', children: 'Link' },
};

export const Loading: Story = {
  args: { variant: 'primary', isLoading: true, children: 'Salvando...' },
};

export const Small: Story = {
  args: { size: 'sm', children: 'Pequeno' },
};

export const Large: Story = {
  args: { size: 'lg', children: 'Grande' },
};

export const FullWidth: Story = {
  args: { fullWidth: true, children: 'Largura total' },
};

export const Disabled: Story = {
  args: { isDisabled: true, children: 'Desabilitado' },
};

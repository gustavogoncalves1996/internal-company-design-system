import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Atoms/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'text' },
    position: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
    delay: { control: 'number' },
  },
  decorators: [
    (Story) => <div style={{ padding: 80, display: 'flex', justifyContent: 'center' }}><Story /></div>,
  ],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    content: 'Dica de ferramenta',
    children: <Button>Passe o mouse</Button>,
  },
};

export const Baixo: Story = {
  args: {
    content: 'Posição inferior',
    position: 'bottom',
    children: <Button variant="secondary">Abaixo</Button>,
  },
};

export const Esquerda: Story = {
  args: {
    content: 'Tooltip à esquerda',
    position: 'left',
    children: <Button variant="outline">Esquerda</Button>,
  },
};

export const Direita: Story = {
  args: {
    content: 'Tooltip à direita',
    position: 'right',
    children: <Button variant="ghost">Direita</Button>,
  },
};

export const ComDelay: Story = {
  args: {
    content: 'Aparece depois de 500ms',
    delay: 500,
    children: <Button>Delay longo</Button>,
  },
};

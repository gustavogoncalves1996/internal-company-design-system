import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['info', 'success', 'warning', 'error'] },
    title: { control: 'text' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    variant: 'info',
    title: 'Informação',
    children: 'Uma nova versão está disponível para atualização.',
  },
};

export const Sucesso: Story = {
  args: {
    variant: 'success',
    title: 'Sucesso!',
    children: 'Seu pedido foi processado com sucesso.',
  },
};

export const Aviso: Story = {
  args: {
    variant: 'warning',
    title: 'Atenção',
    children: 'Seu estoque está abaixo do nível mínimo.',
  },
};

export const Erro: Story = {
  args: {
    variant: 'error',
    title: 'Erro',
    children: 'Não foi possível conectar ao servidor. Tente novamente.',
  },
};

export const SemTitulo: Story = {
  args: {
    variant: 'info',
    children: 'Alerta simples sem título.',
  },
};

export const ComFechar: Story = {
  args: {
    variant: 'warning',
    title: 'Sessão expirando',
    children: 'Sua sessão será encerrada em 5 minutos.',
    onClose: () => alert('Fechar clicado'),
  },
};

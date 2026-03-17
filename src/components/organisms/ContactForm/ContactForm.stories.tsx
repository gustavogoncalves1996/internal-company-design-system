import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ContactForm } from './ContactForm';

const meta: Meta<typeof ContactForm> = {
  title: 'Organisms/ContactForm',
  component: ContactForm,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    submitLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof ContactForm>;

export const Default: Story = {
  args: {
    onSubmit: async (data) => {
      await new Promise((r) => setTimeout(r, 1000));
      alert(`Enviado: ${JSON.stringify(data, null, 2)}`);
    },
    fields: ['name', 'email', 'message'],
  },
};

export const Completo: Story = {
  args: {
    onSubmit: async (data) => {
      await new Promise((r) => setTimeout(r, 1000));
      alert(`Enviado: ${JSON.stringify(data, null, 2)}`);
    },
    fields: ['name', 'email', 'phone', 'subject', 'message'],
    title: 'Entre em contato',
    description: 'Preencha o formulário abaixo e retornaremos em até 24 horas.',
    submitLabel: 'Enviar mensagem',
  },
};

export const Simples: Story = {
  args: {
    onSubmit: async (data) => alert(`Email: ${data.email}, Msg: ${data.message}`),
    fields: ['email', 'message'],
    title: 'Feedback rápido',
    submitLabel: 'Enviar',
  },
};

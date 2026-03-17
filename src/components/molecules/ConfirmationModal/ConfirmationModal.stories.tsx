import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ConfirmationModal } from './ConfirmationModal';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof ConfirmationModal> = {
  title: 'Molecules/ConfirmationModal',
  component: ConfirmationModal,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    variant: { control: 'select', options: ['default', 'danger'] },
    confirmLabel: { control: 'text' },
    cancelLabel: { control: 'text' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof ConfirmationModal>;

export const Default: Story = {
  render: function ConfirmDemo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Confirmação</Button>
        <ConfirmationModal
          isOpen={open}
          onClose={() => setOpen(false)}
          onConfirm={() => { alert('Confirmado!'); setOpen(false); }}
          title="Confirmar ação"
          description="Tem certeza que deseja continuar com esta ação?"
        />
      </>
    );
  },
};

export const Danger: Story = {
  render: function DangerDemo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>Excluir</Button>
        <ConfirmationModal
          isOpen={open}
          onClose={() => setOpen(false)}
          onConfirm={() => { alert('Excluído!'); setOpen(false); }}
          title="Excluir produto?"
          description="Esta ação não pode ser desfeita. Todos os dados serão removidos permanentemente."
          variant="danger"
          confirmLabel="Excluir"
        />
      </>
    );
  },
};

export const Loading: Story = {
  render: function LoadingDemo() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ação lenta</Button>
        <ConfirmationModal
          isOpen={open}
          onClose={() => setOpen(false)}
          onConfirm={() => new Promise(r => setTimeout(r, 2000))}
          title="Processando..."
          description="Aguarde enquanto processamos sua solicitação."
          loading={open}
        />
      </>
    );
  },
};

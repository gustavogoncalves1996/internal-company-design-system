import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof Modal> = {
  title: 'Molecules/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    title: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl', 'full'] },
    closeOnOverlay: { control: 'boolean' },
    showClose: { control: 'boolean' },
  },
  // Use a render wrapper so we can control open/close
  render: function ModalStory(args) {
    const [open, setOpen] = useState(args.isOpen ?? false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal {...args} isOpen={open} onClose={() => setOpen(false)}>
          <p style={{ padding: '0 24px 24px' }}>
            Conteúdo do modal. Clique no X ou no overlay para fechar.
          </p>
        </Modal>
      </>
    );
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  args: {
    title: 'Título do Modal',
    size: 'md',
    closeOnOverlay: true,
    showClose: true,
  },
};

export const Small: Story = {
  args: { title: 'Confirmação', size: 'sm' },
};

export const Large: Story = {
  args: { title: 'Detalhes completos', size: 'lg' },
};

export const FullScreen: Story = {
  args: { title: 'Visualização completa', size: 'full' },
};

export const NoClose: Story = {
  args: {
    title: 'Modal obrigatório',
    showClose: false,
    closeOnOverlay: false,
  },
};

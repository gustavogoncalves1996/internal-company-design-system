import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FileUploader } from './FileUploader';

const meta: Meta<typeof FileUploader> = {
  title: 'Organisms/FileUploader',
  component: FileUploader,
  tags: ['autodocs'],
  argTypes: {
    accept: { control: 'text' },
    maxFiles: { control: 'number' },
    maxSizeMB: { control: 'number' },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    helperText: { control: 'text' },
    error: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FileUploader>;

export const Default: Story = {
  args: {
    accept: 'image/*',
    maxFiles: 5,
    maxSizeMB: 5,
    onFilesSelected: (files) => console.log('Arquivos:', files),
  },
};

export const ArquivoUnico: Story = {
  args: {
    multiple: false,
    maxFiles: 1,
    label: 'Selecione um arquivo',
    accept: 'image/*,.pdf',
  },
};

export const ComHelperText: Story = {
  args: {
    helperText: 'Formatos aceitos: JPG, PNG, GIF. Máximo 10MB.',
    maxSizeMB: 10,
  },
};

export const ComErro: Story = {
  args: {
    error: 'Pelo menos uma imagem é obrigatória.',
  },
};

export const Desabilitado: Story = {
  args: {
    disabled: true,
    label: 'Upload desabilitado',
  },
};

export const AceitaPDFs: Story = {
  args: {
    accept: '.pdf,.doc,.docx',
    label: 'Envie documentos (PDF, DOC)',
    maxFiles: 3,
    maxSizeMB: 20,
    helperText: 'Máximo 3 documentos, 20MB cada.',
  },
};

import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'Atoms/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'text' },
    helperText: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    autoResize: { control: 'boolean' },
    showCount: { control: 'boolean' },
    maxLength: { control: 'number' },
    disabled: { control: 'boolean' },
    rows: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: 'Descrição',
    placeholder: 'Descreva o produto...',
    rows: 4,
  },
};

export const ComHelperText: Story = {
  args: {
    label: 'Mensagem',
    helperText: 'Máximo de 500 caracteres.',
    rows: 3,
  },
};

export const ComErro: Story = {
  args: {
    label: 'Observações',
    error: 'Este campo é obrigatório.',
    rows: 3,
  },
};

export const ComContador: Story = {
  args: {
    label: 'Bio',
    showCount: true,
    maxLength: 200,
    placeholder: 'Fale sobre você...',
    rows: 3,
  },
};

export const AutoResize: Story = {
  args: {
    label: 'Comentário',
    autoResize: true,
    placeholder: 'O campo cresce automaticamente...',
    rows: 2,
  },
};

export const FullWidth: Story = {
  args: {
    label: 'Conteúdo completo',
    fullWidth: true,
    placeholder: 'Largura total...',
    rows: 4,
  },
};

export const Desabilitado: Story = {
  args: {
    label: 'Campo bloqueado',
    disabled: true,
    defaultValue: 'Valor fixo que não pode ser editado.',
    rows: 3,
  },
};

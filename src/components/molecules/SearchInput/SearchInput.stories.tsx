import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchInput } from './SearchInput';

const meta: Meta<typeof SearchInput> = {
  title: 'Molecules/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    autoFocus: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
  args: {
    placeholder: 'Pesquisar...',
  },
};

export const Pequeno: Story = {
  args: { placeholder: 'Buscar', size: 'sm' },
};

export const Grande: Story = {
  args: { placeholder: 'Pesquisar produtos ou serviços...', size: 'lg' },
};

export const Desabilitado: Story = {
  args: { placeholder: 'Busca desabilitada', disabled: true },
};

export const Controlado: Story = {
  render: function ControlledSearch() {
    const [value, setValue] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <SearchInput
          value={value}
          onChange={setValue}
          onSearch={(q) => alert(`Buscar: ${q}`)}
          placeholder="Digite e pressione Enter..."
        />
        <span style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          Valor: &quot;{value}&quot;
        </span>
      </div>
    );
  },
};

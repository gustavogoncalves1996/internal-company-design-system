import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SearchFilterBar } from './SearchFilterBar';

const meta: Meta<typeof SearchFilterBar> = {
  title: 'Molecules/SearchFilterBar',
  component: SearchFilterBar,
  tags: ['autodocs'],
  argTypes: {
    placeholder: { control: 'text' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof SearchFilterBar>;

const mockSuggestions = [
  { id: '1', label: 'Tênis Running', hint: 'Esportes' },
  { id: '2', label: 'Camiseta Básica', hint: 'Moda' },
  { id: '3', label: 'Fone Bluetooth', hint: 'Eletrônicos' },
  { id: '4', label: 'Mochila Urbana', hint: 'Acessórios' },
];

export const Default: Story = {
  render: function SearchDemo() {
    const [query, setQuery] = useState('');
    return (
      <SearchFilterBar
        placeholder="Buscar produtos ou serviços..."
        query={query}
        onQueryChange={setQuery}
        onSearch={(q) => alert(`Buscar: ${q}`)}
        suggestions={query.length > 0 ? mockSuggestions : []}
        onSuggestionSelect={(s) => alert(`Selecionou: ${s.label}`)}
      />
    );
  },
};

export const ComLoading: Story = {
  render: () => (
    <SearchFilterBar
      placeholder="Buscando..."
      query="Tênis"
      loading
    />
  ),
};

export const Vazio: Story = {
  args: {
    placeholder: 'O que você procura?',
  },
};

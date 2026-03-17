import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';
import type { DataTableColumn } from './DataTable';

interface SampleRow {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

const sampleData: SampleRow[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Usuário ${i + 1}`,
  email: `usuario${i + 1}@empresa.com`,
  role: ['Admin', 'Editor', 'Viewer'][i % 3],
  status: ['Ativo', 'Inativo', 'Pendente'][i % 3],
}));

const columns: DataTableColumn<SampleRow>[] = [
  { id: 'id', header: 'ID', accessor: 'id', sortable: true, width: '60px' },
  { id: 'name', header: 'Nome', accessor: 'name', sortable: true },
  { id: 'email', header: 'E-mail', accessor: 'email', sortable: true },
  { id: 'role', header: 'Função', accessor: 'role', sortable: true },
  {
    id: 'status',
    header: 'Status',
    accessor: 'status',
    renderCell: (_value: unknown, row: SampleRow) =>
      React.createElement(
        'span',
        {
          style: {
            padding: '2px 8px',
            borderRadius: 12,
            fontSize: '0.75rem',
            fontWeight: 600,
            background:
              row.status === 'Ativo'
                ? '#dcfce7'
                : row.status === 'Inativo'
                ? '#fee2e2'
                : '#fef9c3',
            color:
              row.status === 'Ativo'
                ? '#166534'
                : row.status === 'Inativo'
                ? '#991b1b'
                : '#854d0e',
          },
        },
        row.status
      ),
  },
];

const keyFn = (row: SampleRow) => String(row.id);

const meta: Meta<typeof DataTable<SampleRow>> = {
  title: 'Organisms/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: {
    pageSize: { control: 'select', options: [5, 10, 25, 50] },
    selectable: { control: 'boolean' },
    loading: { control: 'boolean' },
    striped: { control: 'boolean' },
    stickyHeader: { control: 'boolean' },
    emptyMessage: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof DataTable<SampleRow>>;

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
    keyExtractor: keyFn,
    pageSize: 10,
  },
};

export const WithSelection: Story = {
  args: {
    data: sampleData,
    columns,
    keyExtractor: keyFn,
    selectable: true,
    bulkActions: [
      { label: 'Excluir selecionados', onClick: (rows: SampleRow[]) => alert(`Excluir ${rows.length}`) },
    ],
    pageSize: 10,
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    keyExtractor: keyFn,
    loading: true,
    pageSize: 5,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    keyExtractor: keyFn,
    emptyMessage: 'Nenhum registro encontrado.',
  },
};

export const Striped: Story = {
  args: {
    data: sampleData.slice(0, 8),
    columns,
    keyExtractor: keyFn,
    striped: true,
  },
};

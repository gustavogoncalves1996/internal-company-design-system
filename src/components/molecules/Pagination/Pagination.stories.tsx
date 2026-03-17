import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Molecules/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  argTypes: {
    totalPages: { control: 'number' },
    siblings: { control: 'number' },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  render: function PaginationDemo() {
    const [page, setPage] = useState(1);
    return <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />;
  },
};

export const MuitasPaginas: Story = {
  render: function ManyPages() {
    const [page, setPage] = useState(15);
    return <Pagination currentPage={page} totalPages={50} onPageChange={setPage} />;
  },
};

export const PoucasPaginas: Story = {
  render: function FewPages() {
    const [page, setPage] = useState(1);
    return <Pagination currentPage={page} totalPages={3} onPageChange={setPage} />;
  },
};

export const Pequeno: Story = {
  render: function SmallPagination() {
    const [page, setPage] = useState(1);
    return <Pagination currentPage={page} totalPages={10} onPageChange={setPage} size="sm" />;
  },
};

export const MaisSiblings: Story = {
  render: function MoreSiblings() {
    const [page, setPage] = useState(10);
    return <Pagination currentPage={page} totalPages={20} onPageChange={setPage} siblings={2} />;
  },
};

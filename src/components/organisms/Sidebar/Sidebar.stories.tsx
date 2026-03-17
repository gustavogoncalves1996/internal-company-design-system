import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Sidebar } from './Sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Organisms/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    collapsed: { control: 'boolean' },
    width: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const dashboardGroups = [
  {
    title: 'Principal',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: <span>📊</span>, active: true },
      { label: 'Pedidos', href: '/pedidos', icon: <span>📦</span>, badge: <span style={{ background: '#ef4444', color: '#fff', borderRadius: 9999, padding: '2px 6px', fontSize: '0.65rem' }}>12</span> },
      { label: 'Produtos', href: '/produtos', icon: <span>🏷️</span> },
      { label: 'Clientes', href: '/clientes', icon: <span>👥</span> },
    ],
  },
  {
    title: 'Relatórios',
    items: [
      { label: 'Vendas', href: '/relatorios/vendas', icon: <span>💰</span> },
      { label: 'Análises', href: '/relatorios/analises', icon: <span>📈</span> },
      {
        label: 'Exportar',
        icon: <span>📤</span>,
        children: [
          { label: 'CSV', href: '/exportar/csv' },
          { label: 'PDF', href: '/exportar/pdf' },
          { label: 'Excel', href: '/exportar/excel' },
        ],
      },
    ],
  },
  {
    title: 'Configurações',
    items: [
      { label: 'Conta', href: '/config/conta', icon: <span>⚙️</span> },
      { label: 'Notificações', href: '/config/notificacoes', icon: <span>🔔</span> },
      { label: 'Desabilitado', href: '#', icon: <span>🚫</span>, disabled: true },
    ],
  },
];

export const Default: Story = {
  args: {
    groups: dashboardGroups,
    brand: <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>🛒 Admin</div>,
    footer: <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>v2.0.0</div>,
  },
  decorators: [(Story) => <div style={{ height: '100vh' }}><Story /></div>],
};

export const Colapsada: Story = {
  render: function CollapsedSidebar() {
    const [collapsed, setCollapsed] = useState(true);
    return (
      <div style={{ height: '100vh' }}>
        <Sidebar
          groups={dashboardGroups}
          brand={<span>🛒</span>}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />
      </div>
    );
  },
};

export const Interativa: Story = {
  render: function InteractiveSidebar() {
    const [collapsed, setCollapsed] = useState(false);
    return (
      <div style={{ display: 'flex', height: '100vh' }}>
        <Sidebar
          groups={dashboardGroups}
          brand={<div style={{ fontWeight: 700 }}>🛒 Marketplace</div>}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
          footer={<div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>v2.0.0</div>}
        />
        <main style={{ flex: 1, padding: 32, background: '#f9fafb' }}>
          <h1>Conteúdo principal</h1>
          <p>A sidebar pode ser colapsada clicando no botão toggle.</p>
        </main>
      </div>
    );
  },
};

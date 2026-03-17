import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  FadeIn,
  SlideUp,
  HoverScale,
  PageTransition,
  CartDrawer,
  AnimatedGrid,
  StaggerChildren,
} from './Animations';

const meta: Meta = {
  title: 'Organisms/Animations',
  tags: ['autodocs'],
};

export default meta;

/* ----------------------------------------------------------------
   FadeIn
   ---------------------------------------------------------------- */

export const FadeInDemo: StoryObj = {
  name: 'FadeIn',
  render: () => (
    <FadeIn>
      <div style={{ padding: 32, background: 'var(--ds-color-primary, #4f46e5)', color: '#fff', borderRadius: 12 }}>
        <h3 style={{ margin: 0 }}>FadeIn</h3>
        <p>Este bloco aparece com um efeito de fade.</p>
      </div>
    </FadeIn>
  ),
};

/* ----------------------------------------------------------------
   SlideUp
   ---------------------------------------------------------------- */

export const SlideUpDemo: StoryObj = {
  name: 'SlideUp',
  render: () => (
    <SlideUp>
      <div style={{ padding: 32, background: 'var(--ds-color-secondary, #0891b2)', color: '#fff', borderRadius: 12 }}>
        <h3 style={{ margin: 0 }}>SlideUp</h3>
        <p>Este bloco sobe suavemente ao entrar na tela.</p>
      </div>
    </SlideUp>
  ),
};

/* ----------------------------------------------------------------
   HoverScale
   ---------------------------------------------------------------- */

export const HoverScaleDemo: StoryObj = {
  name: 'HoverScale',
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      {['Card A', 'Card B', 'Card C'].map((label) => (
        <HoverScale key={label}>
          <div
            style={{
              padding: 32,
              background: 'var(--ds-color-bg-card, #fff)',
              border: '1px solid var(--ds-color-border, #e5e7eb)',
              borderRadius: 12,
              cursor: 'pointer',
              textAlign: 'center',
              minWidth: 140,
            }}
          >
            <strong>{label}</strong>
            <p style={{ margin: '8px 0 0', fontSize: 14, opacity: 0.7 }}>Passe o mouse</p>
          </div>
        </HoverScale>
      ))}
    </div>
  ),
};

/* ----------------------------------------------------------------
   PageTransition
   ---------------------------------------------------------------- */

const PageTransitionDemo: React.FC = () => {
  const pages = ['Início', 'Sobre', 'Contato'];
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {pages.map((page, i) => (
          <button
            key={page}
            onClick={() => setCurrent(i)}
            style={{
              padding: '8px 16px',
              borderRadius: 8,
              border: 'none',
              background: current === i ? 'var(--ds-color-primary, #4f46e5)' : '#e5e7eb',
              color: current === i ? '#fff' : '#333',
              cursor: 'pointer',
            }}
          >
            {page}
          </button>
        ))}
      </div>

      <PageTransition pageKey={pages[current]}>
        <div style={{ padding: 32, background: '#f3f4f6', borderRadius: 12 }}>
          <h3 style={{ margin: 0 }}>Página: {pages[current]}</h3>
          <p>Conteúdo da página de {pages[current]}. Clique nos botões acima para navegar.</p>
        </div>
      </PageTransition>
    </div>
  );
};

export const TransicaoDePagina: StoryObj = {
  name: 'PageTransition',
  render: () => <PageTransitionDemo />,
};

/* ----------------------------------------------------------------
   CartDrawer
   ---------------------------------------------------------------- */

const CartDrawerDemo: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        style={{
          padding: '12px 24px',
          borderRadius: 8,
          border: 'none',
          background: 'var(--ds-color-primary, #4f46e5)',
          color: '#fff',
          cursor: 'pointer',
          fontSize: 16,
        }}
      >
        🛒 Abrir Carrinho
      </button>

      <CartDrawer isOpen={open} onClose={() => setOpen(false)} width={360}>
        <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h3 style={{ margin: 0 }}>Carrinho</h3>
            <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer' }}>✕</button>
          </div>
          {['Camiseta Premium', 'Calça Jogger', 'Tênis Sport'].map((item, i) => (
            <div key={item} style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between' }}>
              <span>{item}</span>
              <strong>R$ {(89.9 + i * 50).toFixed(2)}</strong>
            </div>
          ))}
          <div style={{ marginTop: 24, textAlign: 'right' }}>
            <strong>Total: R$ 279,70</strong>
          </div>
        </div>
      </CartDrawer>
    </div>
  );
};

export const Carrinho: StoryObj = {
  name: 'CartDrawer',
  render: () => <CartDrawerDemo />,
};

/* ----------------------------------------------------------------
   StaggerChildren
   ---------------------------------------------------------------- */

export const StaggerDemo: StoryObj = {
  name: 'StaggerChildren',
  render: () => (
    <StaggerChildren stagger={0.08}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          style={{
            padding: 16,
            marginBottom: 8,
            background: 'var(--ds-color-bg-card, #fff)',
            border: '1px solid var(--ds-color-border, #e5e7eb)',
            borderRadius: 8,
          }}
        >
          Item {n} — aparece com stagger
        </div>
      ))}
    </StaggerChildren>
  ),
};

/* ----------------------------------------------------------------
   AnimatedGrid
   ---------------------------------------------------------------- */

export const GridAnimado: StoryObj = {
  name: 'AnimatedGrid',
  render: () => (
    <AnimatedGrid columns="repeat(auto-fill, minmax(180px, 1fr))" gap={16}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div
          key={n}
          style={{
            padding: 24,
            background: 'var(--ds-color-bg-card, #fff)',
            border: '1px solid var(--ds-color-border, #e5e7eb)',
            borderRadius: 12,
            textAlign: 'center',
          }}
        >
          <strong>Card {n}</strong>
          <p style={{ margin: '8px 0 0', fontSize: 14, opacity: 0.7 }}>Grid animado</p>
        </div>
      ))}
    </AnimatedGrid>
  ),
};

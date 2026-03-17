import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

/* ── Section helper ── */
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section style={{ marginBottom: 48 }}>
    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 16, borderBottom: '2px solid #e5e7eb', paddingBottom: 8 }}>
      {title}
    </h2>
    {children}
  </section>
);

const Swatch: React.FC<{ name: string; color: string }> = ({ name, color }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
    <div style={{ width: 60, height: 60, borderRadius: 8, background: color, border: '1px solid #d1d5db' }} />
    <span style={{ fontSize: '0.7rem', color: '#6b7280', textAlign: 'center', wordBreak: 'break-all' }}>{name}</span>
    <code style={{ fontSize: '0.65rem', color: '#9ca3af' }}>{color}</code>
  </div>
);

/* ─── Typography page ─── */
const TypographyPage: React.FC = () => (
  <div style={{ maxWidth: 900, margin: '0 auto', padding: 32, fontFamily: "'Inter', sans-serif" }}>
    <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>Tipografia & Design Tokens</h1>
    <p style={{ color: '#6b7280', marginBottom: 40 }}>
      Referência visual dos tokens de design do sistema. Cores, tipografia, espaçamento, raios e sombras.
    </p>

    {/* Heading scale */}
    <Section title="Escala tipográfica — Headings">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((tag) => {
          const sizes: Record<string, string> = { h1: '2.25rem', h2: '1.875rem', h3: '1.5rem', h4: '1.25rem', h5: '1.125rem', h6: '1rem' };
          return (
            <div key={tag} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <code style={{ width: 40, color: '#9ca3af', fontSize: '0.8rem' }}>{tag}</code>
              <span style={{ fontSize: sizes[tag], fontWeight: 700 }}>
                Design System Heading ({sizes[tag]})
              </span>
            </div>
          );
        })}
      </div>
    </Section>

    {/* Text sizes */}
    <Section title="Escala tipográfica — Corpo de texto">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {([
          ['text-xl', '1.25rem'],
          ['text-lg', '1.125rem'],
          ['text-md', '1rem'],
          ['text-sm', '0.875rem'],
          ['text-xs', '0.75rem'],
        ] as const).map(([name, size]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <code style={{ width: 80, color: '#9ca3af', fontSize: '0.8rem' }}>{name}</code>
            <span style={{ fontSize: size }}>
              O rato roeu a roupa do rei de Roma ({size})
            </span>
          </div>
        ))}
      </div>
    </Section>

    {/* Font weights */}
    <Section title="Pesos tipográficos">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {([
          ['Thin', 100],
          ['Light', 300],
          ['Normal', 400],
          ['Medium', 500],
          ['Semibold', 600],
          ['Bold', 700],
        ] as const).map(([label, w]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <code style={{ width: 100, color: '#9ca3af', fontSize: '0.8rem' }}>{label} ({w})</code>
            <span style={{ fontWeight: w, fontSize: '1.125rem' }}>
              Texto de exemplo — {label}
            </span>
          </div>
        ))}
      </div>
    </Section>

    {/* Color palette */}
    <Section title="Paleta de cores (tema padrão)">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
        <Swatch name="Primary" color="#6366F1" />
        <Swatch name="Primary Dark" color="#4F46E5" />
        <Swatch name="Primary Light" color="#A5B4FC" />
        <Swatch name="Secondary" color="#14B8A6" />
        <Swatch name="Secondary Dark" color="#0D9488" />
        <Swatch name="Secondary Light" color="#5EEAD4" />
        <Swatch name="Accent" color="#F97316" />
        <Swatch name="Accent Dark" color="#EA580C" />
        <Swatch name="Accent Light" color="#FDBA74" />
      </div>

      <h3 style={{ marginTop: 24, fontSize: '1.1rem', fontWeight: 600 }}>Cores semânticas</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 8 }}>
        <Swatch name="Success" color="#22C55E" />
        <Swatch name="Warning" color="#EAB308" />
        <Swatch name="Error" color="#EF4444" />
        <Swatch name="Info" color="#3B82F6" />
      </div>
    </Section>

    {/* Spacing */}
    <Section title="Escala de espaçamento">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {([
          ['4px', 4], ['8px', 8], ['12px', 12], ['16px', 16],
          ['20px', 20], ['24px', 24], ['32px', 32], ['40px', 40], ['48px', 48], ['64px', 64],
        ] as const).map(([label, px]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <code style={{ width: 50, color: '#9ca3af', fontSize: '0.8rem', textAlign: 'right' }}>{label}</code>
            <div style={{ width: px, height: 20, background: '#6366F1', borderRadius: 4 }} />
          </div>
        ))}
      </div>
    </Section>

    {/* Border Radius */}
    <Section title="Border Radius">
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {([
          ['sm — 4px', '4px'],
          ['md — 8px', '8px'],
          ['lg — 12px', '12px'],
          ['xl — 16px', '16px'],
          ['full — 9999px', '9999px'],
        ] as const).map(([label, r]) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 60, height: 60, background: '#6366F1', borderRadius: r }} />
            <code style={{ fontSize: '0.7rem', color: '#9ca3af' }}>{label}</code>
          </div>
        ))}
      </div>
    </Section>

    {/* Shadows */}
    <Section title="Sombras">
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {([
          ['sm', '0 1px 2px 0 rgba(0,0,0,0.05)'],
          ['md', '0 4px 6px -1px rgba(0,0,0,0.1)'],
          ['lg', '0 10px 15px -3px rgba(0,0,0,0.1)'],
          ['xl', '0 20px 25px -5px rgba(0,0,0,0.1)'],
        ] as const).map(([name, shadow]) => (
          <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 80, height: 80, background: '#fff', borderRadius: 8, boxShadow: shadow }} />
            <code style={{ fontSize: '0.7rem', color: '#9ca3af' }}>shadow-{name}</code>
          </div>
        ))}
      </div>
    </Section>
  </div>
);

/* ── Meta ── */
const meta: Meta = {
  title: '📚 Documentação/Tipografia & Tokens',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj;

/** Referência completa de tipografia, cores, espaçamento, raios e sombras */
export const TokensCompletos: Story = {
  render: () => <TypographyPage />,
};

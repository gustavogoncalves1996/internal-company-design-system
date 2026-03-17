import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MultiTenantProvider } from '../theme/MultiTenantProvider';
import { visualThemeList } from '../theme/themeConfig';
import { Button } from '../components/atoms/Button';
import { Badge } from '../components/atoms/Badge';
import { Input } from '../components/atoms/Input';

/* ── Swatch card rendered inside each theme ── */
const ThemeCard: React.FC<{ themeName: string }> = ({ themeName }) => (
  <div
    style={{
      background: 'var(--ds-color-surface, #fff)',
      color: 'var(--ds-color-text, #111)',
      border: '1px solid var(--ds-color-border, #e5e7eb)',
      borderRadius: 'var(--ds-radius-lg, 12px)',
      padding: '24px',
      fontFamily: 'var(--ds-font-family, sans-serif)',
      boxShadow: 'var(--ds-shadow-md, 0 2px 8px rgba(0,0,0,.08))',
      maxWidth: 420,
    }}
  >
    <h3 style={{ margin: '0 0 16px', fontFamily: 'var(--ds-font-family-heading, inherit)', fontWeight: 700, fontSize: '1.25rem' }}>
      {themeName}
    </h3>

    {/* Color palette row */}
    <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
      {['primary', 'primary-dark', 'primary-light', 'secondary', 'secondary-dark', 'secondary-light', 'accent', 'accent-dark', 'accent-light'].map((c) => (
        <div
          key={c}
          title={c}
          style={{
            width: 28,
            height: 28,
            borderRadius: 'var(--ds-radius-sm, 4px)',
            background: `var(--ds-color-${c})`,
            border: '1px solid rgba(0,0,0,.1)',
          }}
        />
      ))}
    </div>

    {/* Component samples */}
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
      <Button variant="primary" size="sm">Primary</Button>
      <Button variant="secondary" size="sm">Secondary</Button>
      <Button variant="outline" size="sm">Outline</Button>
    </div>

    <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="warning">Warning</Badge>
    </div>

    <Input label="Exemplo de input" placeholder="Digite algo..." size="md" />

    {/* Radius & shadows */}
    <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
      {['sm', 'md', 'lg', 'xl'].map((r) => (
        <div
          key={r}
          title={`radius-${r}`}
          style={{
            width: 40,
            height: 40,
            background: 'var(--ds-color-primary)',
            borderRadius: `var(--ds-radius-${r})`,
          }}
        />
      ))}
    </div>
  </div>
);

/* ── Single theme demo (for Controls panel) ── */
const SingleThemeDemo: React.FC<{ themeId: string }> = ({ themeId }) => {
  const theme = visualThemeList.find((t) => t.id === themeId) ?? visualThemeList[0];
  return (
    <MultiTenantProvider tenant={theme}>
      <ThemeCard themeName={theme.name} />
    </MultiTenantProvider>
  );
};

/* ── All themes grid ── */
const AllThemesGrid: React.FC = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: 24, padding: 24 }}>
    {visualThemeList.map((theme) => (
      <MultiTenantProvider key={theme.id} tenant={theme}>
        <ThemeCard themeName={theme.name} />
      </MultiTenantProvider>
    ))}
  </div>
);

/* ── Meta ── */
const meta: Meta = {
  title: '📚 Documentação/Temas Visuais',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    themeId: {
      control: 'select',
      options: visualThemeList.map((t) => t.id),
      description: 'Selecione um tema para visualizar',
    },
  },
};

export default meta;
type Story = StoryObj;

/** Grid com todos os 10 temas visuais lado a lado */
export const TodosOsTemas: Story = {
  render: () => <AllThemesGrid />,
};

/** Visualizar um tema individual com controles */
export const TemaIndividual: Story = {
  args: { themeId: 'minimalista' },
  render: (args: any) => <SingleThemeDemo themeId={args.themeId as string} />,
};

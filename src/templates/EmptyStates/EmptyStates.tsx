import React from 'react';
import { cn } from '../../utils/cn';
import { Button } from '../../components/atoms/Button';
import styles from './EmptyStates.module.css';

export type EmptyStateVariant =
  | 'empty-cart'
  | 'no-results'
  | 'no-reviews'
  | 'no-orders'
  | 'no-favorites'
  | 'error'
  | 'custom';

export interface EmptyStateAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export interface EmptyStatesProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  actions?: EmptyStateAction[];
  compact?: boolean;
  className?: string;
}

const defaultContent: Record<
  Exclude<EmptyStateVariant, 'custom'>,
  { title: string; description: string; icon: React.ReactNode }
> = {
  'empty-cart': {
    title: 'Seu carrinho está vazio',
    description: 'Explore nossos produtos e encontre algo que você ame!',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M20 24h4l4 16h12l4-12H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="44" r="2" fill="currentColor" />
        <circle cx="38" cy="44" r="2" fill="currentColor" />
      </svg>
    ),
  },
  'no-results': {
    title: 'Nenhum resultado encontrado',
    description: 'Tente ajustar os filtros ou busque por termos diferentes.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="28" cy="28" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M36 36l8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 28h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  'no-reviews': {
    title: 'Nenhuma avaliação ainda',
    description: 'Seja o primeiro a avaliar este produto ou serviço!',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M32 20l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  'no-orders': {
    title: 'Nenhum pedido realizado',
    description: 'Quando você fizer sua primeira compra, ela aparecerá aqui.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="22" y="18" width="20" height="28" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M27 26h10M27 32h10M27 38h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  'no-favorites': {
    title: 'Nenhum favorito salvo',
    description: 'Adicione produtos ou serviços aos favoritos para encontrá-los facilmente.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M32 42s-10-6.5-10-13a6 6 0 0 1 10-4.5A6 6 0 0 1 42 29c0 6.5-10 13-10 13z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  error: {
    title: 'Algo deu errado',
    description: 'Ocorreu um erro inesperado. Por favor, tente novamente.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M32 22v14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="42" r="2" fill="currentColor" />
      </svg>
    ),
  },
};

export const EmptyStates: React.FC<EmptyStatesProps> = ({
  variant = 'no-results',
  title,
  description,
  icon,
  actions = [],
  compact = false,
  className,
}) => {
  const defaults = variant !== 'custom' ? defaultContent[variant] : null;
  const displayTitle = title || defaults?.title || '';
  const displayDescription = description || defaults?.description || '';
  const displayIcon = icon || defaults?.icon;

  return (
    <div
      className={cn(styles.container, compact && styles.compact, className)}
      role="status"
      aria-label={displayTitle}
    >
      {displayIcon && <div className={styles.icon}>{displayIcon}</div>}
      <h3 className={styles.title}>{displayTitle}</h3>
      {displayDescription && <p className={styles.description}>{displayDescription}</p>}
      {actions.length > 0 && (
        <div className={styles.actions}>
          {actions.map((action, i) => (
            <Button
              key={i}
              variant={action.variant || (i === 0 ? 'primary' : 'secondary')}
              size="md"
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

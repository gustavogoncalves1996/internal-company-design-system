import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatusBadge.module.css';

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'refunded'
  | 'service-completed'
  | 'service-in-progress'
  | 'service-scheduled';

export interface StatusBadgeProps {
  status: OrderStatus;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
  pulse?: boolean;
  className?: string;
}

const defaultLabels: Record<OrderStatus, string> = {
  pending: 'Pendente',
  processing: 'Processando',
  paid: 'Pago',
  shipped: 'Enviado',
  delivered: 'Entregue',
  completed: 'Concluído',
  cancelled: 'Cancelado',
  refunded: 'Reembolsado',
  'service-completed': 'Serviço Concluído',
  'service-in-progress': 'Em Andamento',
  'service-scheduled': 'Agendado',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  size = 'md',
  showDot = true,
  pulse = false,
  className,
}) => {
  const displayLabel = label || defaultLabels[status] || status;

  return (
    <span
      className={cn(
        styles.badge,
        styles[`status_${status.replace('-', '_')}`],
        styles[`size_${size}`],
        className
      )}
      role="status"
      aria-label={displayLabel}
    >
      {showDot && (
        <span
          className={cn(styles.dot, pulse && styles.pulse)}
          aria-hidden="true"
        />
      )}
      {displayLabel}
    </span>
  );
};

StatusBadge.displayName = 'StatusBadge';

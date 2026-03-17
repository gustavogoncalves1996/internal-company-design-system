import React from 'react';
import { cn } from '../../utils/cn';
import styles from './CheckoutStepper.module.css';

export interface CheckoutStep {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface CheckoutStepperProps {
  steps: CheckoutStep[];
  currentStep: number;
  /** Content to render for each step — keyed by step index */
  children?: React.ReactNode;
  onStepClick?: (stepIndex: number) => void;
  /** Allow clicking completed steps to go back */
  allowNavigation?: boolean;
  orientation?: 'horizontal' | 'vertical';
  loading?: boolean;
  className?: string;
}

const defaultSteps: CheckoutStep[] = [
  { id: 'cart', label: 'Carrinho' },
  { id: 'identification', label: 'Identificação' },
  { id: 'payment', label: 'Pagamento' },
  { id: 'confirmation', label: 'Confirmação' },
];

export const CheckoutStepper: React.FC<CheckoutStepperProps> = ({
  steps = defaultSteps,
  currentStep,
  children,
  onStepClick,
  allowNavigation = true,
  orientation = 'horizontal',
  loading = false,
  className,
}) => {
  if (loading) {
    return (
      <div
        className={cn(styles.container, styles[orientation], styles.skeleton, className)}
        aria-busy="true"
        aria-label="Carregando etapas"
      >
        <div className={styles.skeletonSteps}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={styles.skeletonStep}>
              <div className={cn(styles.skeletonCircle, styles.shimmer)} />
              <div className={cn(styles.skeletonLabel, styles.shimmer)} />
            </div>
          ))}
        </div>
        <div className={cn(styles.skeletonContent, styles.shimmer)} />
      </div>
    );
  }

  const getStepStatus = (index: number): 'completed' | 'active' | 'upcoming' => {
    if (index < currentStep) return 'completed';
    if (index === currentStep) return 'active';
    return 'upcoming';
  };

  const handleStepClick = (index: number) => {
    if (!allowNavigation || !onStepClick) return;
    if (index < currentStep) {
      onStepClick(index);
    }
  };

  return (
    <div className={cn(styles.container, styles[orientation], className)}>
      {/* Steps indicator */}
      <nav className={styles.stepsNav} aria-label="Etapas do checkout">
        <ol className={styles.stepsList}>
          {steps.map((step, index) => {
            const status = getStepStatus(index);
            const isClickable = allowNavigation && status === 'completed' && !!onStepClick;

            return (
              <li key={step.id} className={cn(styles.stepItem, styles[`step_${status}`])}>
                {index > 0 && (
                  <div
                    className={cn(
                      styles.connector,
                      index <= currentStep && styles.connectorActive
                    )}
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  className={cn(styles.stepButton, isClickable && styles.stepClickable)}
                  onClick={() => handleStepClick(index)}
                  disabled={!isClickable}
                  aria-current={status === 'active' ? 'step' : undefined}
                  aria-label={`Etapa ${index + 1}: ${step.label}${status === 'completed' ? ' (concluída)' : status === 'active' ? ' (atual)' : ' (pendente)'}`}
                >
                  <span className={styles.stepIndicator}>
                    {status === 'completed' ? (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : step.icon ? (
                      step.icon
                    ) : (
                      <span className={styles.stepNumber}>{index + 1}</span>
                    )}
                  </span>
                  <span className={styles.stepText}>
                    <span className={styles.stepLabel}>{step.label}</span>
                    {step.description && (
                      <span className={styles.stepDescription}>{step.description}</span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Step content */}
      {children && (
        <div className={styles.content} role="region" aria-label={`Etapa: ${steps[currentStep]?.label || ''}`}>
          {children}
        </div>
      )}
    </div>
  );
};

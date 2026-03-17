import React, { useState } from 'react';
import styles from './CheckoutTemplate.module.css';
import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/currency';

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

export interface CheckoutItem {
  id: string;
  title: string;
  image: string;
  price: number; // cents
  quantity: number;
  variant?: string;
}

export interface CheckoutStepDef {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface CheckoutTemplateProps {
  items: CheckoutItem[];
  steps: CheckoutStepDef[];
  currentStep?: number;
  onStepChange?: (step: number) => void;
  subtotal: number;
  shipping?: number;
  discount?: number;
  total: number;
  currency?: string;
  locale?: string;
  onFinish?: () => void;
  finishLabel?: string;
  isFinishing?: boolean;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export const CheckoutTemplate: React.FC<CheckoutTemplateProps> = ({
  items,
  steps,
  currentStep: controlledStep,
  onStepChange,
  subtotal,
  shipping,
  discount,
  total,
  currency = 'BRL',
  locale = 'pt-BR',
  onFinish,
  finishLabel = 'Finalizar pedido',
  isFinishing = false,
  className,
}) => {
  const [internalStep, setInternalStep] = useState(0);
  const step = controlledStep ?? internalStep;
  const setStep = (s: number) => { onStepChange?.(s); setInternalStep(s); };

  const fp = (v: number) => formatPrice(v, { currency, locale });
  const isLast = step === steps.length - 1;

  return (
    <div className={cn(styles.template, className)}>
      {/* Stepper */}
      <nav className={styles.stepper} aria-label="Etapas do checkout">
        <ol className={styles.stepList}>
          {steps.map((s, i) => {
            const status = i < step ? 'completed' : i === step ? 'active' : 'pending';
            return (
              <li key={s.id} className={cn(styles.stepItem, styles[status])}>
                <button
                  type="button"
                  className={styles.stepBtn}
                  onClick={() => i < step && setStep(i)}
                  disabled={i > step}
                  aria-current={status === 'active' ? 'step' : undefined}
                >
                  <span className={styles.stepCircle}>
                    {status === 'completed' ? '✓' : i + 1}
                  </span>
                  <span className={styles.stepLabel}>{s.label}</span>
                </button>
                {i < steps.length - 1 && <span className={cn(styles.stepLine, status === 'completed' && styles.stepLineDone)} />}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className={styles.body}>
        {/* Step content */}
        <section className={styles.stepContent} aria-label={steps[step]?.label}>
          {steps[step]?.content}

          <div className={styles.stepActions}>
            {step > 0 && (
              <button type="button" className={styles.backBtn} onClick={() => setStep(step - 1)}>
                ← Voltar
              </button>
            )}
            {isLast ? (
              <button
                type="button"
                className={cn(styles.nextBtn, styles.finishBtn)}
                onClick={onFinish}
                disabled={isFinishing}
              >
                {isFinishing ? 'Processando…' : finishLabel}
              </button>
            ) : (
              <button type="button" className={styles.nextBtn} onClick={() => setStep(step + 1)}>
                Continuar →
              </button>
            )}
          </div>
        </section>

        {/* Order summary sidebar */}
        <aside className={styles.summary} aria-label="Resumo do pedido">
          <h3 className={styles.summaryTitle}>Resumo do pedido</h3>

          <ul className={styles.itemList}>
            {items.map((item) => (
              <li key={item.id} className={styles.summaryItem}>
                <img src={item.image} alt={item.title} className={styles.itemImg} />
                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>{item.title}</span>
                  {item.variant && <span className={styles.itemVariant}>{item.variant}</span>}
                  <span className={styles.itemQty}>Qtd: {item.quantity}</span>
                </div>
                <span className={styles.itemPrice}>{fp(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Subtotal</span><span>{fp(subtotal)}</span>
            </div>
            {shipping !== undefined && (
              <div className={styles.totalRow}>
                <span>Frete</span><span>{shipping === 0 ? 'Grátis' : fp(shipping)}</span>
              </div>
            )}
            {discount !== undefined && discount > 0 && (
              <div className={cn(styles.totalRow, styles.discountRow)}>
                <span>Desconto</span><span>−{fp(discount)}</span>
              </div>
            )}
            <div className={cn(styles.totalRow, styles.grandTotal)}>
              <span>Total</span><span>{fp(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

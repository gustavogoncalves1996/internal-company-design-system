/**
 * @fileoverview ContactForm component — validated contact form organism.
 *
 * @description
 * Complete contact form with built-in validation, error handling,
 * loading state, and success feedback.
 *
 * @example
 * ```tsx
 * <ContactForm
 *   onSubmit={async (data) => {
 *     await api.sendContact(data);
 *   }}
 *   fields={['name', 'email', 'phone', 'subject', 'message']}
 * />
 * ```
 */

import React, { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ContactForm.module.css';

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export type ContactFormField = 'name' | 'email' | 'phone' | 'subject' | 'message';

export interface ContactFormProps {
  onSubmit: (data: ContactFormData) => Promise<void> | void;
  fields?: ContactFormField[];
  title?: string;
  description?: string;
  submitLabel?: string;
  className?: string;
}

type FormErrors = Partial<Record<ContactFormField, string>>;

function validate(data: ContactFormData, fields: ContactFormField[]): FormErrors {
  const errors: FormErrors = {};
  if (fields.includes('name') && !data.name.trim()) errors.name = 'Name is required';
  if (fields.includes('email')) {
    if (!data.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email address';
  }
  if (fields.includes('phone') && data.phone && !/^[\d\s\-+()]{7,}$/.test(data.phone)) {
    errors.phone = 'Invalid phone number';
  }
  if (fields.includes('message') && !data.message.trim()) errors.message = 'Message is required';
  return errors;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  onSubmit,
  fields = ['name', 'email', 'message'],
  title = 'Get in Touch',
  description = "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  submitLabel = 'Send Message',
  className,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '', email: '', phone: '', subject: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = useCallback((field: ContactFormField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      const validationErrors = validate(formData, fields);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setIsSubmitting(true);
      try {
        await onSubmit(formData);
        setIsSuccess(true);
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      } catch {
        setErrors({ message: 'Failed to send. Please try again.' });
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, fields, onSubmit]
  );

  if (isSuccess) {
    return (
      <div className={cn(styles.form, styles.success, className)}>
        <div className={styles.successIcon}>✓</div>
        <h3 className={styles.successTitle}>Message Sent!</h3>
        <p className={styles.successDesc}>Thank you for contacting us. We'll get back to you shortly.</p>
        <button
          className={styles.resetBtn}
          onClick={() => setIsSuccess(false)}
          type="button"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={cn(styles.form, className)} onSubmit={handleSubmit} noValidate>
      {title && <h2 className={styles.title}>{title}</h2>}
      {description && <p className={styles.description}>{description}</p>}

      <div className={styles.fieldsGrid}>
        {fields.includes('name') && (
          <div className={styles.field}>
            <label className={styles.label}>Name *</label>
            <input
              className={cn(styles.input, errors.name && styles.inputError)}
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Your full name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </div>
        )}

        {fields.includes('email') && (
          <div className={styles.field}>
            <label className={styles.label}>Email *</label>
            <input
              className={cn(styles.input, errors.email && styles.inputError)}
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="you@email.com"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>
        )}

        {fields.includes('phone') && (
          <div className={styles.field}>
            <label className={styles.label}>Phone</label>
            <input
              className={cn(styles.input, errors.phone && styles.inputError)}
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </div>
        )}

        {fields.includes('subject') && (
          <div className={styles.field}>
            <label className={styles.label}>Subject</label>
            <input
              className={styles.input}
              type="text"
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="How can we help?"
            />
          </div>
        )}

        {fields.includes('message') && (
          <div className={cn(styles.field, styles.fieldFull)}>
            <label className={styles.label}>Message *</label>
            <textarea
              className={cn(styles.textarea, errors.message && styles.inputError)}
              value={formData.message}
              onChange={(e) => handleChange('message', e.target.value)}
              placeholder="Tell us about your project..."
              rows={5}
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className={styles.error}>{errors.message}</span>}
          </div>
        )}
      </div>

      <button
        type="submit"
        className={styles.submitBtn}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Sending...' : submitLabel}
      </button>
    </form>
  );
};

ContactForm.displayName = 'ContactForm';

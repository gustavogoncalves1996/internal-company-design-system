import React from 'react';
import styles from './Kbd.module.css';
import { cn } from '../../../utils/cn';

export interface KbdProps {
  children: React.ReactNode;
  size?: 'sm' | 'md';
  className?: string;
}

export const Kbd: React.FC<KbdProps> = ({ children, size = 'md', className }) => (
  <kbd className={cn(styles.kbd, styles[size], className)}>{children}</kbd>
);

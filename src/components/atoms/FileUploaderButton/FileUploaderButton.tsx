import React, { useRef } from 'react';
import styles from './FileUploaderButton.module.css';
import { cn } from '../../../utils/cn';

export interface FileUploaderButtonProps {
  onFiles: (files: FileList) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  className?: string;
}

export const FileUploaderButton: React.FC<FileUploaderButtonProps> = ({
  onFiles,
  accept,
  multiple = false,
  disabled = false,
  variant = 'outline',
  size = 'md',
  children = 'Selecionar arquivo',
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFiles(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled}
        className={cn(styles.button, styles[variant], styles[size], className)}
        aria-label={typeof children === 'string' ? children : 'Selecionar arquivo'}
      >
        <svg className={styles.icon} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M16.88 9.1A4 4 0 0 0 16 1.88 3.5 3.5 0 0 0 9 3.5h.09A5.5 5.5 0 0 0 4 9a4 4 0 0 0 .88 7.9h3.37a.75.75 0 0 0 0-1.5H4.88A2.5 2.5 0 0 1 4.37 10a4 4 0 0 1 1.32-2.84A.75.75 0 0 0 6 6.5 3.5 3.5 0 0 1 9.5 3h.09A2 2 0 0 1 13 2a2.5 2.5 0 0 1 2.5 3.13.75.75 0 0 0 .52.84A2.5 2.5 0 0 1 14.62 10h-1.87a.75.75 0 0 0 0 1.5h1.87a4 4 0 0 0 2.26-7.4z" />
          <path d="M10.53 8.22a.75.75 0 0 0-1.06 0l-3 3a.75.75 0 1 0 1.06 1.06l1.72-1.72V17a.75.75 0 0 0 1.5 0v-6.44l1.72 1.72a.75.75 0 1 0 1.06-1.06l-3-3z" />
        </svg>
        {children}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className={styles.hidden}
        tabIndex={-1}
        aria-hidden="true"
      />
    </>
  );
};

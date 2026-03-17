import React, { useState, useRef, useCallback } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FileUploader.module.css';

export interface UploadedFile {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: 'pending' | 'uploading' | 'done' | 'error';
  errorMessage?: string;
}

export interface FileUploaderProps {
  accept?: string;
  maxFiles?: number;
  maxSizeMB?: number;
  multiple?: boolean;
  onFilesSelected?: (files: File[]) => void;
  onFileRemove?: (fileId: string) => void;
  files?: UploadedFile[];
  disabled?: boolean;
  label?: string;
  helperText?: string;
  error?: string;
  className?: string;
}

let idCounter = 0;
const genId = () => `file_${++idCounter}_${Date.now()}`;

export const FileUploader: React.FC<FileUploaderProps> = ({
  accept = 'image/*',
  maxFiles = 10,
  maxSizeMB = 5,
  multiple = true,
  onFilesSelected,
  onFileRemove,
  files: controlledFiles,
  disabled = false,
  label = 'Arraste imagens aqui ou clique para selecionar',
  helperText,
  error,
  className,
}) => {
  const [internalFiles, setInternalFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const files = controlledFiles ?? internalFiles;

  const processFiles = useCallback(
    (newFiles: FileList | File[]) => {
      const fileArray = Array.from(newFiles);
      const remaining = maxFiles - files.length;
      const validFiles = fileArray
        .slice(0, remaining)
        .filter((f) => f.size <= maxSizeMB * 1024 * 1024);

      if (validFiles.length === 0) return;

      const uploadedFiles: UploadedFile[] = validFiles.map((file) => ({
        id: genId(),
        file,
        preview: URL.createObjectURL(file),
        progress: 0,
        status: 'pending' as const,
      }));

      if (!controlledFiles) {
        setInternalFiles((prev) => [...prev, ...uploadedFiles]);
      }
      onFilesSelected?.(validFiles);
    },
    [files.length, maxFiles, maxSizeMB, controlledFiles, onFilesSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      if (disabled) return;
      processFiles(e.dataTransfer.files);
    },
    [disabled, processFiles]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = '';
  };

  const removeFile = (id: string) => {
    if (!controlledFiles) {
      setInternalFiles((prev) => {
        const file = prev.find((f) => f.id === id);
        if (file) URL.revokeObjectURL(file.preview);
        return prev.filter((f) => f.id !== id);
      });
    }
    onFileRemove?.(id);
  };

  return (
    <div className={cn(styles.container, className)}>
      {/* Drop zone */}
      <div
        className={cn(
          styles.dropzone,
          isDragOver && styles.dropzoneActive,
          disabled && styles.dropzoneDisabled,
          error && styles.dropzoneError
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !disabled && inputRef.current?.click()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        aria-label={label}
        aria-disabled={disabled}
      >
        <svg className={styles.dropIcon} width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M20 12v16M12 20h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className={styles.dropLabel}>{label}</p>
        <p className={styles.dropHint}>
          {accept.includes('image') ? 'PNG, JPG, WEBP' : accept} • Máx. {maxSizeMB}MB
          {multiple && ` • Até ${maxFiles} arquivos`}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          className={styles.hiddenInput}
          tabIndex={-1}
          disabled={disabled}
        />
      </div>

      {/* Error/Helper */}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {helperText && !error && <p className={styles.helper}>{helperText}</p>}

      {/* Previews */}
      {files.length > 0 && (
        <div className={styles.previews} role="list" aria-label="Arquivos selecionados">
          {files.map((f) => (
            <div key={f.id} className={styles.previewItem} role="listitem">
              <div className={styles.previewImgWrapper}>
                <img src={f.preview} alt={f.file.name} className={styles.previewImg} />
                {f.status === 'uploading' && (
                  <div className={styles.progressOverlay}>
                    <div className={styles.progressBar} style={{ width: `${f.progress}%` }} />
                  </div>
                )}
                {f.status === 'error' && (
                  <div className={styles.errorOverlay} title={f.errorMessage}>!</div>
                )}
                {f.status === 'done' && (
                  <div className={styles.doneOverlay} aria-label="Upload concluído">✓</div>
                )}
              </div>
              <div className={styles.previewInfo}>
                <span className={styles.previewName} title={f.file.name}>{f.file.name}</span>
                <span className={styles.previewSize}>
                  {(f.file.size / 1024).toFixed(0)} KB
                </span>
              </div>
              <button
                type="button"
                className={styles.removeBtn}
                onClick={() => removeFile(f.id)}
                aria-label={`Remover ${f.file.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

FileUploader.displayName = 'FileUploader';

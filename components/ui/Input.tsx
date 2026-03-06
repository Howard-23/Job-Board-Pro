import React from 'react';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export function Input({
  label,
  error,
  icon,
  className = '',
  id,
  ...props
}: InputProps) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div class={`${styles.wrapper} ${className}`}>
      {label && (
        <label for={inputId} class={styles.label}>
          {label}
        </label>
      )}
      <div class={`${styles.inputWrapper} ${error ? styles.hasError : ''}`}>
        {icon && <span class={styles.icon}>{icon}</span>}
        <input
          id={inputId}
          class={`${styles.input} ${icon ? styles.hasIcon : ''}`}
          {...props}
        />
      </div>
      {error && <span class={styles.error}>{error}</span>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  
  return (
    <div class={`${styles.wrapper} ${className}`}>
      {label && (
        <label for={textareaId} class={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        class={`${styles.textarea} ${error ? styles.hasError : ''}`}
        {...props}
      />
      {error && <span class={styles.error}>{error}</span>}
    </div>
  );
}


import React from 'react'

/* Export TextareaProps usado por: ./index.ts, ./textarea.stories.test.tsx */
export interface TextareaProps {
  label?: string
  id: string
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  rows?: number
  maxLength?: number
  className?: string
  textareaClassName?: string
}

/* Export Textarea usado por: ../../routes/login.tsx, ../profile-panel.tsx, ./index.ts, ./textarea.stories.test.tsx, ./textarea.stories.tsx, ./textarea.test.tsx */
export const Textarea: React.FC<TextareaProps> = ({
  label,
  id,
  value = '',
  onChange,
  placeholder,
  required = false,
  disabled = false,
  rows = 4,
  maxLength,
  className = '',
  textareaClassName = '',
}) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-gray-700 dark:text-gray-200"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed resize-none ${textareaClassName}`}
      />
    </div>
  )
}

import React from 'react'

/* Export InputVariant usado por: ./index.ts */
export type InputVariant = 'text' | 'email' | 'password' | 'number' | 'url'

/* Export InputProps usado por: ./index.ts */
export interface InputProps {
  label: string
  id: string
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  variant?: InputVariant
  name?: string
  min?: number
  max?: number
  className?: string
  inputClassName?: string
  showToggle?: boolean
}

/* Export Input usado por: ../../routes/login.tsx, ../ChatInterface.tsx, ../VlsUnlockPanel.tsx, ../bot-manager.tsx, ../chat-settings-panel.tsx, ../profile-panel.tsx, ./index.ts, ./input.stories.test.ts, ./input.stories.ts, ./input.test.tsx */
export const Input: React.FC<InputProps> = ({
  label,
  id,
  value = '',
  onChange,
  placeholder,
  required = false,
  disabled = false,
  readOnly = false,
  variant = 'text',
  name,
  min,
  max,
  className = '',
  inputClassName = '',
  showToggle = false,
}) => {
  const [visible, setVisible] = React.useState(false)
  const effectiveType = showToggle
    ? visible
      ? 'text'
      : 'password'
    : variant === 'password'
      ? 'password'
      : variant === 'number'
        ? 'number'
        : 'text'

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        htmlFor={id}
        className="text-sm font-medium text-gray-700 dark:text-gray-200"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type={effectiveType}
          id={id}
          name={name}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          min={min}
          max={max}
          className={`w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed read-only:bg-gray-50 dark:read-only:bg-gray-900 transition-colors ${inputClassName}`}
        />
        {showToggle && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide value' : 'Show value'}
            className="absolute inset-y-0 right-2 flex items-center px-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
    </div>
  )
}

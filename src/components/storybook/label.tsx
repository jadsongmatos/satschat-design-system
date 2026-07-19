import React from 'react'

/* Export LabelProps usado por: ./index.ts, ./label.stories.test.tsx */
export interface LabelProps {
  htmlFor?: string
  children: React.ReactNode
  required?: boolean
  className?: string
  danger?: boolean
}

/* Export Label usado por: ../../routes/login.tsx, ../chat-settings-panel.tsx, ../profile-panel.tsx, ./index.ts, ./label.stories.test.tsx, ./label.stories.tsx, ./label.test.tsx */
export const Label: React.FC<LabelProps> = ({
  htmlFor,
  children,
  required = false,
  className = '',
  danger = false,
}) => {
  const baseColor = danger
    ? 'text-red-500 dark:text-red-400'
    : 'text-gray-700 dark:text-gray-200'
  return (
    <label
      htmlFor={htmlFor}
      className={`text-sm font-semibold ${baseColor} ${className}`}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  )
}

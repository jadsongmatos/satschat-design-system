import React from 'react'

/* Export DialogProps usado por: ./dialog.stories.test.tsx, ./index.ts */
export interface DialogProps {
  title: string
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
  /** Omit to always render (legacy usage: wrap the call in `{cond && <Dialog>}`). Pass to let Dialog control its own overlay. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

/* Export Dialog usado por: ../ChatInterface.tsx, ./dialog.stories.test.tsx, ./dialog.stories.tsx, ./dialog.test.tsx, ./index.ts */
export const Dialog: React.FC<DialogProps> = ({
  title,
  children,
  footer,
  className = '',
  open,
  onOpenChange,
}) => {
  const controlled = open !== undefined
  const visible = controlled ? open : true

  React.useEffect(() => {
    if (!controlled || !visible || !onOpenChange) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [controlled, visible, onOpenChange])

  if (!visible) return null

  const panel = (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden ${className}`}
    >
      {title && (
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
            {title}
          </h2>
        </div>
      )}
      <div className="px-6 py-6">{children}</div>
      {footer && (
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          {footer}
        </div>
      )}
    </div>
  )

  if (!controlled) return panel

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange?.(false)
      }}
    >
      {panel}
    </div>
  )
}

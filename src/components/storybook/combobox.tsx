import * as React from 'react'
import { CheckIcon, ChevronDownIcon } from 'lucide-react'
import { Combobox as BaseCombobox } from '@base-ui/react'

/* Export ComboboxOption usado por: ../../lib/cln-presets.ts, ./combobox.stories.test.tsx, ./combobox.test.tsx, ./index.ts */
export interface ComboboxOption {
  value: string
  label: string
  isProjectProvider?: boolean
}

/* Export ComboboxProps usado por: ./combobox.stories.test.tsx, ./index.ts */
export interface ComboboxProps {
  options: Array<ComboboxOption>
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  disabled?: boolean
}

const { Root, Input, Portal, Positioner, Popup, List, Item, ItemIndicator } =
  BaseCombobox

/* Export Combobox usado por: ../chat-settings-panel.tsx, ../profile-panel.tsx, ./combobox.stories.test.tsx, ./combobox.stories.tsx, ./combobox.test.tsx, ./index.ts */
export const Combobox: React.FC<ComboboxProps> = ({
  options,
  value,
  onValueChange,
  placeholder,
  className = '',
  inputClassName = '',
  disabled = false,
}) => {
  const handleValueChange = React.useCallback(
    (v: string | null) => {
      if (typeof v === 'string') onValueChange(v)
    },
    [onValueChange],
  )

  const handleInputValueChange = React.useCallback(
    (inputValue: string) => {
      onValueChange(inputValue)
    },
    [onValueChange],
  )

  return (
    <div className={`flex flex-col ${className}`}>
      <Root
        value={value || null}
        onValueChange={handleValueChange}
        inputValue={value}
        onInputValueChange={handleInputValueChange}
        disabled={disabled}
      >
        <div className="relative flex items-center">
          <Input
            placeholder={placeholder}
            className={`w-full px-4 py-3 bg-white/5 dark:bg-gray-800 border border-white/10 dark:border-gray-600 rounded-xl text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 dark:focus:border-blue-400 dark:focus:ring-blue-400 transition-all text-sm ${inputClassName}`}
          />
          <ChevronDownIcon className="pointer-events-none absolute right-4 size-4 text-gray-400 dark:text-gray-500" />
        </div>
        <Portal>
          <Positioner sideOffset={4} className="z-50">
            <Popup className="max-h-60 min-w-[--anchor-width] overflow-y-auto rounded-xl border border-white/10 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-2xl shadow-black/50">
              <List>
                {options.map((option) => (
                  <Item
                    key={option.value}
                    value={option.value}
                    className="relative flex w-full cursor-default items-center gap-2 py-2.5 pr-8 pl-4 text-sm text-gray-900 dark:text-gray-100 outline-none select-none data-[highlighted]:bg-blue-50 dark:data-[highlighted]:bg-blue-900/30"
                  >
                    <span className="flex-1 truncate">{option.label}</span>
                    <span className="absolute right-3 flex size-4 items-center justify-center">
                      <ItemIndicator>
                        <CheckIcon className="size-4 text-blue-600 dark:text-blue-400" />
                      </ItemIndicator>
                    </span>
                  </Item>
                ))}
              </List>
            </Popup>
          </Positioner>
        </Portal>
      </Root>
    </div>
  )
}

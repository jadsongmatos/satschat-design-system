import { describe, expect, it } from 'vitest'

describe('storybook/index barrel', () => {
  it('re-exports Input', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Input).toBeDefined()
  })

  it('re-exports Label', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Label).toBeDefined()
  })

  it('re-exports Textarea', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Textarea).toBeDefined()
  })

  it('re-exports RadioGroup, RadioGroupProps, and RadioOption', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.RadioGroup).toBeDefined()
  })

  it('re-exports Slider and SliderProps', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Slider).toBeDefined()
  })

  it('re-exports Dialog and DialogProps', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Dialog).toBeDefined()
  })

  it('re-exports Button and ButtonProps', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Button).toBeDefined()
  })

  it('re-exports Combobox, ComboboxProps, and ComboboxOption', async () => {
    const mod = await import('#/components/storybook/index')
    expect(mod.Combobox).toBeDefined()
  })
})

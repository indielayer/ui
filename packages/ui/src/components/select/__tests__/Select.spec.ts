import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, ref } from 'vue'
import Select from '../Select.vue'
import { injectOptionsKey } from '../../../composables/keys'

const PopoverStub = defineComponent({
  name: 'XPopover',
  setup(_, { expose, slots }) {
    const isOpen = ref(false)

    expose({
      show: () => { isOpen.value = true },
      hide: () => { isOpen.value = false },
      isOpen,
    })

    return () => [
      slots.default?.(),
      slots.content?.(),
    ]
  },
})

describe('Select', () => {
  it('renders without errors', () => {
    const wrapper = mount(Select)

    expect(wrapper.vm).toBeTruthy()
  })

  it('renders option descriptions in the dropdown', () => {
    Element.prototype.scrollIntoView = () => {}

    const wrapper = mount(Select, {
      props: {
        modelValue: 'percentile',
        options: [
          {
            value: 'percentile',
            label: 'By percentile',
            description: 'Promote and demote by cohort placement percentages.',
          },
          {
            value: 'rank',
            label: 'By Rank',
            description: 'Promote and demote using tier change on Rank-based Rewards.',
          },
        ],
      },
      global: {
        stubs: {
          XPopover: PopoverStub,
        },
      },
    })

    expect(wrapper.text()).toContain('Promote and demote by cohort placement percentages.')
    expect(wrapper.text()).toContain('Promote and demote using tier change on Rank-based Rewards.')
  })

  it('exposes listbox semantics and a translatable clear name', async () => {
    Element.prototype.scrollIntoView = () => {}

    const wrapper = mount(Select, {
      props: {
        label: 'Country',
        modelValue: 'pt',
        clearable: true,
        options: [
          { value: 'pt', label: 'Portugal' },
          { value: 'es', label: 'Spain' },
        ],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const trigger = wrapper.get('[role="combobox"]')

    expect(trigger.attributes('aria-autocomplete')).toBe('none')
    expect(trigger.attributes('aria-haspopup')).toBe('listbox')
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(trigger.attributes('tabindex')).toBe('0')
    expect(wrapper.find('label').attributes('tabindex')).toBeUndefined()

    const labelledBy = trigger.attributes('aria-labelledby')?.split(' ') ?? []

    expect(labelledBy).toHaveLength(2)
    expect(wrapper.get(`#${labelledBy[0]}`).text()).toBe('Country')
    expect(wrapper.get(`#${labelledBy[1]}`).text()).toBe('Portugal')
    expect(wrapper.get('[role="listbox"]').attributes('id')).toBe(trigger.attributes('aria-controls'))
    expect(wrapper.get('[role="listbox"]').attributes('aria-labelledby')).toBe(labelledBy.join(' '))
    expect(wrapper.get('[role="listbox"]').attributes('aria-label')).toBeUndefined()

    const options = wrapper.findAll('[role="option"]')

    expect(options).toHaveLength(2)
    expect(options[0].attributes('aria-selected')).toBe('true')
    expect(options[0].attributes('aria-posinset')).toBe('1')
    expect(options[1].attributes('aria-posinset')).toBe('2')
    expect(options[0].attributes('aria-setsize')).toBe('2')
    expect(options[1].attributes('aria-setsize')).toBe('2')
    expect(options[1].attributes('aria-selected')).toBe('false')
    expect(wrapper.get('button').attributes('aria-label')).toBe('Clear value')

    await trigger.trigger('focus')
    document.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', bubbles: true }))
    await wrapper.vm.$nextTick()

    expect(wrapper.get('[role="combobox"]').attributes('aria-expanded')).toBe('true')
    expect(wrapper.get('[role="combobox"]').attributes('aria-activedescendant')).toBe(options[0].attributes('id'))
  })

  it('uses ariaLabel when there is no visible label', () => {
    const wrapper = mount(Select, {
      props: {
        ariaLabel: 'Country',
        modelValue: 'pt',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const labelledBy = wrapper.get('[role="combobox"]').attributes('aria-labelledby')?.split(' ') ?? []

    expect(wrapper.get(`#${labelledBy[0]}`).text()).toBe('Country')
    expect(wrapper.get(`#${labelledBy[1]}`).text()).toBe('Portugal')
  })

  it('reads clear and empty labels from Select defaults', () => {
    const wrapper = mount(Select, {
      props: {
        clearable: true,
        modelValue: 'pt',
        options: [],
      },
      global: {
        stubs: { XPopover: PopoverStub },
        provide: {
          [injectOptionsKey as symbol]: {
            defaults: { Select: { clearLabel: 'Limpar', emptyLabel: 'Sem opções' } },
          },
        },
      },
    })

    expect(wrapper.get('button').attributes('aria-label')).toBe('Limpar')
    expect(wrapper.text()).toContain('Sem opções')
  })

  it('lets a clearLabel prop override the default', () => {
    const wrapper = mount(Select, {
      props: {
        clearable: true,
        clearLabel: 'Effacer',
        modelValue: 'pt',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
        provide: {
          [injectOptionsKey as symbol]: {
            defaults: { Select: { clearLabel: 'Limpar' } },
          },
        },
      },
    })

    expect(wrapper.get('button').attributes('aria-label')).toBe('Effacer')
  })

  it('marks the filter input as the combobox', () => {
    const wrapper = mount(Select, {
      props: {
        filterable: true,
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const input = wrapper.get('input')

    expect(wrapper.get('[role="button"]').attributes('aria-activedescendant')).toBeUndefined()
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-autocomplete')).toBe('list')
    expect(input.attributes('aria-controls')).toBe(wrapper.get('[role="listbox"]').attributes('id'))
    expect(input.attributes('aria-labelledby')).toBeTruthy()
  })

  it('opens the filterable trigger with Space and still allows spaces in the filter', async () => {
    Element.prototype.scrollIntoView = () => {}

    const wrapper = mount(Select, {
      attachTo: document.body,
      props: {
        filterable: true,
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const trigger = wrapper.get('[role="button"]')

    await trigger.trigger('focus')

    const open = new KeyboardEvent('keydown', { code: 'Space', bubbles: true, cancelable: true })

    trigger.element.dispatchEvent(open)
    await wrapper.vm.$nextTick()

    expect(open.defaultPrevented).toBe(true)
    expect(trigger.attributes('aria-expanded')).toBe('true')

    const typed = new KeyboardEvent('keydown', { code: 'Space', bubbles: true, cancelable: true })

    wrapper.get('input').element.dispatchEvent(typed)
    await wrapper.vm.$nextTick()

    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('omits aria-activedescendant when the active option is outside the virtual window', async () => {
    Element.prototype.scrollIntoView = () => {}

    const options = Array.from({ length: 40 }, (_, index) => ({
      value: `v${index}`,
      label: `Option ${index}`,
    }))

    const wrapper = mount(Select, {
      props: {
        label: 'Country',
        modelValue: 'v30',
        filterable: true,
        virtualList: true,
        virtualListItemHeight: 33,
        options,
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    await wrapper.get('[role="button"]').trigger('focus')
    document.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowDown', bubbles: true }))
    await wrapper.vm.$nextTick()

    const rendered = wrapper.findAll('[role="option"]')

    expect(rendered.length).toBeGreaterThan(0)
    expect(rendered.length).toBeLessThan(options.length)
    expect(wrapper.find('[id$="-option-30"]').exists()).toBe(false)
    expect(wrapper.get('input').attributes('aria-activedescendant')).toBeUndefined()
    expect(rendered[0].attributes('aria-posinset')).toBe('1')
    expect(rendered[0].attributes('aria-setsize')).toBe(String(options.length))

    const scroller = wrapper.get('[role="listbox"]').element.parentElement as HTMLElement

    scroller.scrollTop = 33 * 15
    scroller.dispatchEvent(new Event('scroll'))
    await wrapper.vm.$nextTick()

    const scrolled = wrapper.findAll('[role="option"]')

    expect(scrolled.length).toBeGreaterThan(0)
    expect(scrolled.length).toBeLessThan(options.length)
    expect(scrolled[0].attributes('data-select-option-index')).toBe('6')
    expect(scrolled[0].attributes('aria-posinset')).toBe('7')
    expect(scrolled[0].attributes('aria-setsize')).toBe(String(options.length))

    scroller.scrollTop = 0
    scroller.dispatchEvent(new Event('scroll'))
    await wrapper.get('input').setValue('Option 1')

    const filtered = wrapper.findAll('[role="option"]')

    expect(filtered.length).toBeGreaterThan(0)
    expect(filtered[0].attributes('aria-posinset')).toBe('1')
    expect(filtered.every((option) => option.attributes('aria-setsize') === '11')).toBe(true)
  })

  it('names a custom-trigger listbox from the visible label', () => {
    const wrapper = mount(Select, {
      props: {
        label: 'Country',
        ariaLabel: 'Ignored',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      slots: {
        input: '<button type="button">Pick</button>',
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const listbox = wrapper.get('[role="listbox"]')
    const labelId = wrapper.get('p').attributes('id')

    expect(listbox.attributes('aria-labelledby')).toBe(labelId)
    expect(listbox.attributes('aria-label')).toBeUndefined()
    expect(wrapper.get(`#${labelId}`).text()).toBe('Country')
    expect(wrapper.find('[id$="-value"]').exists()).toBe(false)
  })

  it('names a custom-trigger listbox with ariaLabel when there is no visible label', () => {
    const wrapper = mount(Select, {
      props: {
        ariaLabel: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      slots: {
        input: '<button type="button">Pick</button>',
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const listbox = wrapper.get('[role="listbox"]')

    expect(listbox.attributes('aria-labelledby')).toBeUndefined()
    expect(listbox.attributes('aria-label')).toBe('Country')
    expect(wrapper.find('[id$="-label"]').exists()).toBe(false)
    expect(wrapper.find('[id$="-value"]').exists()).toBe(false)
  })

  it('focuses the default trigger when the visible label is clicked', async () => {
    const wrapper = mount(Select, {
      attachTo: document.body,
      props: {
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    await wrapper.get('p span').trigger('click')

    expect(document.activeElement).toBe(wrapper.get('[role="combobox"]').element)
    wrapper.unmount()
  })

  it('leaves focus unchanged when the label tooltip is clicked', async () => {
    const wrapper = mount(Select, {
      attachTo: document.body,
      props: {
        label: 'Country',
        tooltip: 'Help',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    await wrapper.get('.x-tooltip').trigger('click')

    expect(document.activeElement).not.toBe(wrapper.get('[role="combobox"]').element)
    wrapper.unmount()
  })

  it('does not redirect visible-label clicks for native or custom triggers', async () => {
    const native = mount(Select, {
      attachTo: document.body,
      props: {
        native: true,
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
    })

    await native.get('p span').trigger('click')

    expect(document.activeElement).not.toBe(native.get('label').element)
    expect(document.activeElement).not.toBe(native.get('select').element)
    native.unmount()

    const custom = mount(Select, {
      attachTo: document.body,
      props: {
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
      slots: {
        input: '<button type="button">Pick</button>',
      },
      global: {
        stubs: { XPopover: PopoverStub },
      },
    })

    const button = custom.get('button').element as HTMLButtonElement

    button.focus()
    await custom.get('p span').trigger('click')

    expect(document.activeElement).toBe(button)
    custom.unmount()
  })

  it('keeps native mode on the real select', () => {
    const wrapper = mount(Select, {
      props: {
        native: true,
        label: 'Country',
        options: [{ value: 'pt', label: 'Portugal' }],
      },
    })

    expect(wrapper.find('[role="button"]').exists()).toBe(false)
    expect(wrapper.find('[role="combobox"]').exists()).toBe(false)
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
    expect(wrapper.get('label').attributes('tabindex')).toBe('0')
  })
})

<script setup lang="ts">
import { ref } from 'vue'
import type { SelectOption } from '@indielayer/ui'

const selected = ref<string>()
const selected2 = ref<string>()
const options = ref<SelectOption[]>([
  { value: 'A', label: 'Option A' },
  { value: 'B', label: 'Option B' },
  { value: 'C', label: 'Option C' },
])

const descriptions = [
  'Lorem ipsum dolor sit amet.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
]

function genOptions(x: number) {
  const options: SelectOption[] = []

  for (let i = 0; i < x; i++) {
    options.push({
      value: i.toString(),
      label: 'Option ' + i,
      description: descriptions[i % descriptions.length],
      prefix: 'bg-green-500',
      suffix: 'dude' + i.toString(),
    })
  }

  return options
}

const options2 = ref<SelectOption[]>(genOptions(1000))
</script>

<template>
  <div class="grid md:grid-cols-3 gap-4">
    <x-select
      v-model="selected"
      label="Simple native select"
      placeholder="Placeholder"
      :options="options"
      helper="Helper text"
      tooltip="Tooltip here"
      native
    />
    <x-select
      v-model="selected2"
      label="Filterable - virtual list"
      placeholder="Placeholder"
      filterable
      filterable-prefix
      filterable-suffix
      clearable
      clear-label="Clear selected value"
      empty-label="No results"
      virtual-list
      :virtual-list-item-height="88"
      :options="options2"
    >
      <template #prefix="{ item }">
        <div class="w-2 h-2 shrink-0 rounded-full text-xs" :class="item.prefix"></div>
      </template>
      <template #suffix="{ item }">
        <span class="text-secondary-400 text-xs font-mono">#{{ item.suffix }}</span>
      </template>
    </x-select>
    <x-select
      v-model="selected"
      label="Custom input"
      :options="options"
      helper="Helper text"
      tooltip="Tooltip here"
    >
      <template #input="{ popover, label, disabled }">
        <button
          type="button"
          class="w-full text-left border rounded-md px-3 py-2"
          :disabled="disabled"
          @click="popover?.show()"
        >{{ label || 'Select an option' }}</button>
      </template>
    </x-select>
  </div>
</template>

<script setup lang="ts">
import { XDatepicker } from '@indielayer/ui'
import UsageDemoCode from './usage.vue?raw'
import UsageDemo from './usage.vue'
import TextInputDemoCode from './text-input.vue?raw'
import TextInputDemo from './text-input.vue'

const title = 'Datepicker'
const description = 'Date and time picker styled as a wrapper around @vuepic/vue-datepicker. Use it for forms that need calendar or datetime selection with Indielayer look and feel.'
const components = [XDatepicker]
const lazyDatepickerSnippet = `import { defineAsyncComponent } from 'vue'

const XDatepicker = defineAsyncComponent(() =>
  import('@indielayer/ui/datepicker').then((m) => m.XDatepicker),
)`
const demos = [{
  name: 'Usage',
  description: 'Basic example with common props.',
  code: UsageDemoCode,
  component: UsageDemo,
}, {
  name: 'Text input',
  description: 'Editable input so dates can be typed as well as picked from the calendar.',
  code: TextInputDemoCode,
  component: TextInputDemo,
}]
</script>

<template>
  <document-page
    github="https://github.com/indielayer/ui/blob/main/packages/ui/docs/pages/component/datepicker"
    :title="title"
    :description="description"
    :components="components"
    :demos="demos"
  >
    <x-alert type="info" color="warning" outlined>
      This component is just a wrapper for the @vuepic/vue-datepicker package to fit the look and feel. For more documentation please see <x-link
        href="https://vue3datepicker.com/"
        external
        target="blank"
        shadow
        rel="noopener noreferrer"
      >@vuepic/vue-datepicker</x-link> documentation.
    </x-alert>
    <p class="my-4">
      <code>app.use(UI)</code> registers every component, including the datepicker. To load the calendar on demand, install with <code>createUI</code> and omit <code>XDatepicker</code>, then import <code>@indielayer/ui/datepicker</code> where the screen needs it. Calendar styles still load with the main <code>@indielayer/ui</code> entry.
    </p>
    <code-snippet
      lang="js"
      :code="lazyDatepickerSnippet"
    />
  </document-page>
</template>

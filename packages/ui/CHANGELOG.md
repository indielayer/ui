# @indielayer/ui

## 2.2.3

### Patch Changes

- fix(link): base color secondary ([`03f3745`](https://github.com/indielayer/ui/commit/03f3745ce48a4da7ccb5b0d732a7eb1d7ee8f694))

## 2.2.2

### Patch Changes

- fix(tabs): ahref link colors ([`8f6adbd`](https://github.com/indielayer/ui/commit/8f6adbd44d246b1fb5516d0cf067eb1d71399444))
- fix(tab): selected tab link color ([`312bc29`](https://github.com/indielayer/ui/commit/312bc29726dd412097811571f4f28bf458da031b))
- fix(avatar): keep palette background with images (avoid transparent chip) ([`0823127`](https://github.com/indielayer/ui/commit/0823127f35060cd46f9f6f30c34b0a7e641a7cc9))
- fix(select): narrow widths ([`0823127`](https://github.com/indielayer/ui/commit/0823127f35060cd46f9f6f30c34b0a7e641a7cc9))
- fix(popover): min w ([`c0d183e`](https://github.com/indielayer/ui/commit/c0d183e932120bf68d80753413ecdc20e1e024dd))

## 2.2.1

### Patch Changes

- fix(tooltip): shadow overlapping ([`d7fb721`](https://github.com/indielayer/ui/commit/d7fb721d716db2533bfd9cc4c06bdc8e1296c449))
- style: minor adjustments to dark mode ([#158](https://github.com/indielayer/ui/pull/158)) ([`49b5cf2`](https://github.com/indielayer/ui/commit/49b5cf2fb39ed96c239cc4d1e92892f48bbf0107))
- fix(avatar): border around source image ([`f08346d`](https://github.com/indielayer/ui/commit/f08346d7811f2c795cc96208e1715601c11761d9))

## 2.2.0

### Minor Changes

- feat(select): support optional description text on select options ([#155](https://github.com/indielayer/ui/pull/155)) ([`b07d8af`](https://github.com/indielayer/ui/commit/b07d8af3cdd55585f4ab481a8f3d3a73dca70444))
- feat(slider): add marks ticks/labels, step="mark" snapping, and optional value tooltip ([#155](https://github.com/indielayer/ui/pull/155)) ([`b07d8af`](https://github.com/indielayer/ui/commit/b07d8af3cdd55585f4ab481a8f3d3a73dca70444))

### Patch Changes

- fix(datepicker): teleport menu to body by default so it stacks above sticky headers ([#155](https://github.com/indielayer/ui/pull/155)) ([`b07d8af`](https://github.com/indielayer/ui/commit/b07d8af3cdd55585f4ab481a8f3d3a73dca70444))
- style(base): adjust base theme for dark ([#155](https://github.com/indielayer/ui/pull/155)) ([`b07d8af`](https://github.com/indielayer/ui/commit/b07d8af3cdd55585f4ab481a8f3d3a73dca70444))

## 2.1.5

### Patch Changes

- fix(datepicker): make the clear control clickable without reopening the calendar ([`11c42d6`](https://github.com/indielayer/ui/commit/11c42d6c91853d36f0f929d3d5f516482167e7c1))
- fix(input): match native time/date input height to text inputs at sm/xs sizes ([`11c42d6`](https://github.com/indielayer/ui/commit/11c42d6c91853d36f0f929d3d5f516482167e7c1))
- fix(tabs): null active tab on unmount ([`ff25993`](https://github.com/indielayer/ui/commit/ff25993d7124c74a204fc63fb98b42a1813039c7))
- fix(tabs): restore horizontal scroll and scroll-to-active when tabs overflow ([`c238754`](https://github.com/indielayer/ui/commit/c23875432fe57a57b63d518063472b6f119d379b))
- fix: mark JS CSS injection as a side effect so Vite 8 / Rolldown keeps component styles in production ([`11cb034`](https://github.com/indielayer/ui/commit/11cb034d542f4adf0f79d4e410cc1097f1ffcc5c))

## 2.1.4

### Patch Changes

- fix(inputgroup): ignore popover inputs ([`8b01c0a`](https://github.com/indielayer/ui/commit/8b01c0ab1576f126f78ddcf972cb2daf97d9f869))

## 2.1.3

### Patch Changes

- fix(select): prefix alignment ([`c7705e8`](https://github.com/indielayer/ui/commit/c7705e8b4fe8fbff1d8ac0f093451f4d1be98c6d))

## 2.1.2

### Patch Changes

- fix(avatar): flatten css dark mode ([#150](https://github.com/indielayer/ui/pull/150)) ([`e909f96`](https://github.com/indielayer/ui/commit/e909f968e53d697645e1c1a3508bba9e0b5995c3))

## 2.1.1

### Patch Changes

- fix(input): add inputmode and enterkeyhint to input and textarea ([#146](https://github.com/indielayer/ui/pull/146)) ([`ea06bbf`](https://github.com/indielayer/ui/commit/ea06bbf9703927d9368a53d6eb266aa13280c620))
- fix(popover): flatten nested CSS selectors

  Popover and Scroll SFC styles used nested `&` rules that postcss without tailwindcss/nesting does not compile, which left floating poppers at opacity 0. Flatten selectors so styles work in TW4 apps and the lib build.
  ([#145](https://github.com/indielayer/ui/pull/145)) ([`f9f7de2`](https://github.com/indielayer/ui/commit/f9f7de2a2c01ea235d85ab3a8fc28a04d2c2142a))

- fix(input): forward undeclared HTML attributes to native form controls

  Input, Textarea, Slider, Upload, Checkbox, Radio, RadioButton, and Toggle now bind leftover attributes (`autocomplete`, `aria-*`, `data-*`, `capture`, etc.) to their native input. `class`, `style`, and undeclared event listeners stay on the field wrapper.
  ([#148](https://github.com/indielayer/ui/pull/148)) ([`33d5a47`](https://github.com/indielayer/ui/commit/33d5a47687e09cb3490dced7df850953cc2a2f5c))

- fix(modal): use dvh and safe-area padding on iOS ([#149](https://github.com/indielayer/ui/pull/149)) ([`d956f15`](https://github.com/indielayer/ui/commit/d956f1537be031e7c6262fb65f52f5260ac1a645))

## 2.1.0

### Minor Changes

- feat(button): add tooltip and tooltipPosition props ([`52e5125`](https://github.com/indielayer/ui/commit/52e5125ce150bd38ce13341d7e7847b6c50a721f))
- feat(tabs): add compact variant and tooltip support ([`4931f7b`](https://github.com/indielayer/ui/commit/4931f7b02cc2b48300d707d145c96cd21f1595f3))

### Patch Changes

- fix(theme): use color-scheme for native date/time icons in .dark ([`5295c09`](https://github.com/indielayer/ui/commit/5295c092a74b72d92343cf05e7ecc878c09d01c6))
- fix(datepicker): keep theme CSS vars on the teleported menu ([`1411412`](https://github.com/indielayer/ui/commit/141141231efb873c06cae7815cb105e4b0866668))
- fix(tabs): shadow overflow on remove ([`999b3a0`](https://github.com/indielayer/ui/commit/999b3a02deb735ebfaebfff5ae6f5bef8e039931))
- fix(notifications): keep offset padding from blocking clicks underneath ([`5ab5077`](https://github.com/indielayer/ui/commit/5ab5077d4a2073f78d5a7f9d21ea2f32897f9687))
- fix(upload): support HTML accept MIME wildcards like image/\* ([`12c31ac`](https://github.com/indielayer/ui/commit/12c31ac9d877e2acf178542007a37c7d85e8683f))

## 2.0.0

### Major Changes

- Migrate to Tailwind CSS v4 with a CSS-first public API.

  **Breaking changes**

  - Peer dependency is now `tailwindcss@^4.0.0` (requires Safari 16.4+, Chrome 111+, Firefox 128+).
  - Removed `@indielayer/ui/tailwind.preset` — use `@import "@indielayer/ui/tailwind.css"` in your app stylesheet instead.
  - Configure content scanning with `@source` directives; JavaScript `tailwind.config.js` presets are no longer used.

  **Migration**

  1. Upgrade Tailwind and add `@tailwindcss/postcss` (Vite: `css.postcss.plugins`; Nuxt: `postcss.plugins`).
  2. Replace `@tailwind` directives with `@import "tailwindcss"` and import `@indielayer/ui/tailwind.css`.
  3. Add `@source` paths including `node_modules/@indielayer/ui/{lib,src}/**/*`.
  4. Update renamed utilities (`shadow-sm` → `shadow-xs`, `flex-grow` → `grow`, `outline-none` → `outline-hidden`, etc.) if you copied v3 class names.

  See the [Tailwind upgrade guide](https://tailwindcss.com/docs/upgrade-guide) and the docs getting-started page.
  ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))

### Minor Changes

- feat(table): optional multiple sort ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))
- Add `defaults` option on `UIOptions` for app-wide component prop defaults (e.g. `Alert: { outlined: true }`). Defaults merge in `useTheme` and via `useResolvedComponentProps` for template usage. Themed components use `optionalBooleanProp()` for variant/layout booleans so omitted props stay `undefined` and receive app defaults (Vue otherwise coerces plain `Boolean` to `false`). ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))
- Add `XEmpty` component for empty states with title, description, icon, actions slot, and optional bordered layout. ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))
- Add `XInputGroup` for inline multi-field controls with a shared label and InputFooter. Supports `XInput`, `XTextarea`, `XSelect`, and `XDatepicker` as children. ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))
- feat(stepper)!: rebuild as multi-step wizard with named slots and navigation API

  BREAKING CHANGE: `XStepper` no longer uses manual `status` or `label` on steps. Use `value`, `title`, named panel slots (`#stepId`), optional `#summary-stepId` slots, and exposed `next()` / `prev()` / `goTo()` / `reset()` methods. `v-model` is the active step `value` (string or number), not a numeric index.
  ([#139](https://github.com/indielayer/ui/pull/139)) ([`8744d9d`](https://github.com/indielayer/ui/commit/8744d9d56cde572b14e0f89737a12be171fae45c))

## 1.18.1

### Patch Changes

- fix(select): item prefix/suffix typescript ([#140](https://github.com/indielayer/ui/pull/140)) ([`1c392d1`](https://github.com/indielayer/ui/commit/1c392d11b2e54c105ced2ec689edaac33063e18d))

## 1.18.0

### Minor Changes

- feat(select): add prefix suffix slots to selected option ([`f33c8f1`](https://github.com/indielayer/ui/commit/f33c8f1bb19f4593d3949ac261863f914e092e8d))

### Patch Changes

- fix(input): suffix padding right ([`097106e`](https://github.com/indielayer/ui/commit/097106e3206ff5261ad8f9820c8d296172ad6117))

## 1.17.0

### Minor Changes

- feat: add virtual components ([#137](https://github.com/indielayer/ui/pull/137)) ([`a189c6e`](https://github.com/indielayer/ui/commit/a189c6e52da0d152d0abdcd4f15d424bb68c63cf))

### Patch Changes

- fix(select): add missing open event ([`7d223cb`](https://github.com/indielayer/ui/commit/7d223cb20d18d008ec60e9f287a4476f2d854ae4))

## 1.16.0

### Minor Changes

- feat(table): add footer ([`2c4fe4b`](https://github.com/indielayer/ui/commit/2c4fe4b32098347aee9e7bc4eea98eaf641f3d48))

### Patch Changes

- fix(tooltip): adjust arrow position ([`7f784df`](https://github.com/indielayer/ui/commit/7f784df5abeef2deb01a7bcecf97afbae7973dca))

## 1.15.3

### Patch Changes

- fix(tooltip): allow passing attrs ([`e4190c0`](https://github.com/indielayer/ui/commit/e4190c028cb2188c30bef59331ba7272fd32a0cb))

## 1.15.2

### Patch Changes

- fix(tooltip): replace popover with custom ([#132](https://github.com/indielayer/ui/pull/132)) ([`178b901`](https://github.com/indielayer/ui/commit/178b9014d6891efff3311142faaa84de8524be98))

## 1.15.1

### Patch Changes

- fix(textarea): modelvalue null value ([`262f54a`](https://github.com/indielayer/ui/commit/262f54afce4474c4905c04ba282f6ff23e83465b))

## 1.15.0

### Minor Changes

- feat(table): add link prop ([#128](https://github.com/indielayer/ui/pull/128)) ([`bbae4d2`](https://github.com/indielayer/ui/commit/bbae4d29c0b84c60c6706813fcf9d6549f6e1a09))
- feat(textarea): add prefix and suffix slots ([`d1c661b`](https://github.com/indielayer/ui/commit/d1c661bf385db10b1eece6b93c0aca4cd541e5ee))
- feat(input): add clearable prop ([`bb603ab`](https://github.com/indielayer/ui/commit/bb603aba06cb695e78321dbcf2adc6c634bcabd9))
- feat: add counter to input and textarea ([`ec6cb80`](https://github.com/indielayer/ui/commit/ec6cb80be245d6b6e496780b86bb7d7ac9760a54))

### Patch Changes

- perf: table, select and drawer checks ([#130](https://github.com/indielayer/ui/pull/130)) ([`b1a5897`](https://github.com/indielayer/ui/commit/b1a589770f8110b6264cf0422d87ed2f4387d365))
- feat(tag): add link prop ([`62828f3`](https://github.com/indielayer/ui/commit/62828f37dd4fe738504b3d98b2353f2c4473e728))
- style(avatar): show both name and image ([`f72d48e`](https://github.com/indielayer/ui/commit/f72d48ea92d0d44f1c432eb922874d5a8b33d284))

## 1.14.5

### Patch Changes

- style(select): checkbox margin ([`11b8fab`](https://github.com/indielayer/ui/commit/11b8faba9598943afa81be360dc348561b341113))
- style(datepicker): clearable button top margin ([`708af9d`](https://github.com/indielayer/ui/commit/708af9d8f819d09082b9b2a6f8eed424e0f064b7))

## 1.14.4

### Patch Changes

- fix(modal): focus trap ([`c718cc9`](https://github.com/indielayer/ui/commit/c718cc91d3a347eb5992573b05094d5018a1be15))
- fix(select): empty when wrong model ([`bd3ab90`](https://github.com/indielayer/ui/commit/bd3ab9015b8226bc5ae906fcdada5de24f323e9e))
- style(tab): vertical block padding ([`c65b857`](https://github.com/indielayer/ui/commit/c65b857329b0c837b7097439207165e5e3ae4b66))
- fix(checkbox): hide label if empty ([`227dc5b`](https://github.com/indielayer/ui/commit/227dc5be8bd87b64628e10f884cf6080401068e5))

## 1.14.3

### Patch Changes

- style(checkbox): disabled icon color ([`355c544`](https://github.com/indielayer/ui/commit/355c544fd18fd5a159f8e153d53f66a20f33b0e4))
- fix(notifications): position offset ([`2539875`](https://github.com/indielayer/ui/commit/2539875760fe5e9f165fc870a6823376d5950270))
- fix(checkbox): disabled and readonly ([`d77de31`](https://github.com/indielayer/ui/commit/d77de31e5d58cfcca36231a665f472c323949cc2))
- fix(badge): pointer events none ([`e3b2c68`](https://github.com/indielayer/ui/commit/e3b2c6813d68f02d04deda551c3189cdf7bd9fec))

## 1.14.2

### Patch Changes

- fix(useFocusTrap): remove ref watcher ([`1e10495`](https://github.com/indielayer/ui/commit/1e104959d775dad1761f4cc97b88d0cdede3741b))

## 1.14.1

### Patch Changes

- fix(table): stop selectable propagation ([`5cd111e`](https://github.com/indielayer/ui/commit/5cd111e4acb2208bb7d328559c68c69aa2a0079c))
- style(table): align sort on table header ([`b9b51b7`](https://github.com/indielayer/ui/commit/b9b51b7de86dfaa5faf27bd7fe1a4bee90715599))

## 1.14.0

### Minor Changes

- feat(table): add selectable rows ([`07814c2`](https://github.com/indielayer/ui/commit/07814c215f915f2ca4fd1b3c96bc974c9eb11ea7))

### Patch Changes

- style(button): add focus visible outline ([`9a2c470`](https://github.com/indielayer/ui/commit/9a2c47013c149bb1a527e30c4a4ffa2506bb99d1))
- refactor: improve usevirtuallist structure ([`cc6b86c`](https://github.com/indielayer/ui/commit/cc6b86cc32af03fcb90916cb032cd5599569ccc4))
- fix(select): break if all options are disabled ([`03e078a`](https://github.com/indielayer/ui/commit/03e078aba3b65769cafbe88246172603d19cfeb0))

## 1.13.2

### Patch Changes

- fix(table): align table header ([`7ac3440`](https://github.com/indielayer/ui/commit/7ac34400fed48d7d841b78d816137153c3178cc7))

## 1.13.1

### Patch Changes

- fix(select): hidden tags count ([#119](https://github.com/indielayer/ui/pull/119)) ([`752b7f6`](https://github.com/indielayer/ui/commit/752b7f606b5602b236b2d074f21b1a79b3bcb048))

## 1.13.0

### Minor Changes

- feat(table): add tooltip for header ([#118](https://github.com/indielayer/ui/pull/118)) ([`6925a35`](https://github.com/indielayer/ui/commit/6925a35b64fedab5be59d0d559bf51eead37ac28))
- feat(select): add clearable option, improve truncate ([#116](https://github.com/indielayer/ui/pull/116)) ([`03d72cb`](https://github.com/indielayer/ui/commit/03d72cb2ec3485f6d10d75788d1dcd2c68d410a2))

### Patch Changes

- chore(datepicker): update version ([`43fc9c3`](https://github.com/indielayer/ui/commit/43fc9c3f2441bdcf64868329e173abf862b13f33))

## 1.12.1

### Patch Changes

- style(tab): adjust block tab padding ([`615e088`](https://github.com/indielayer/ui/commit/615e088419bcf9dfa5340ac4db09d7c41bbf69d9))
- fix(upload): correct reset method to clear file input ([#114](https://github.com/indielayer/ui/pull/114)) ([`3237884`](https://github.com/indielayer/ui/commit/323788470d03bf2a9145fd6223e209833b747973))

## 1.12.0

### Minor Changes

- feat(tag): add prefix and prefix-tag slots to the tag and select components respectively ([#112](https://github.com/indielayer/ui/pull/112)) ([`7ba09c4`](https://github.com/indielayer/ui/commit/7ba09c4e89e249673d543f73aafe332bcc81376c))

## 1.11.0

### Minor Changes

- feat(select): multi selection with checkboxes ([#110](https://github.com/indielayer/ui/pull/110)) ([`9a59d63`](https://github.com/indielayer/ui/commit/9a59d631767ce24a9ddc2733de7789415eb6f786))

## 1.10.5

### Patch Changes

- style(table): adjust table cell height ([`ecdf90f`](https://github.com/indielayer/ui/commit/ecdf90f8298ea203d11c0a9374bedb7816b36ac9))
- style(button): adjust icon padding ([`504bb1d`](https://github.com/indielayer/ui/commit/504bb1da199abce72622960485be8ea1d097427f))

## 1.10.4

### Patch Changes

- fix(datepicker): add missing time-picker prop ([#107](https://github.com/indielayer/ui/pull/107)) ([`1648bba`](https://github.com/indielayer/ui/commit/1648bba25514bd72e836bded56956d2bb4ac5dda))

## 1.10.3

### Patch Changes

- style(button): adjust icon padding size md and xl ([`5d0f254`](https://github.com/indielayer/ui/commit/5d0f254f4a08f0ebd3670db7a405c9b4eec40139))
- chore(form): expose validate and submit methods ([`512afe3`](https://github.com/indielayer/ui/commit/512afe35b86bbcfeecd6bf25ec339ca78a2a1c80))

## 1.10.2

### Patch Changes

- style(select): hide suffix and prefix if empty ([`cf2b5d8`](https://github.com/indielayer/ui/commit/cf2b5d8bb91bc6210eb7ccca94d936a1ddacf977))
- chore(datepicker): update version and props ([`23300bd`](https://github.com/indielayer/ui/commit/23300bd68e3bd5443f2f8641dac55aa5dce203b9))
- style(select): add slot for input override ([`ec88d6e`](https://github.com/indielayer/ui/commit/ec88d6e9ad9b0a4166ab81d17b81da3762f2192a))
- chore: export useFocusTrap ([`91646b7`](https://github.com/indielayer/ui/commit/91646b768e3ce9b5b3e01d291d27759161b5e3ff))
- style(tag): adapt to support outlined with filled bg ([`96c78cd`](https://github.com/indielayer/ui/commit/96c78cd796d92abf105eb82d069e78c2ff6522a7))

## 1.10.1

### Patch Changes

- style(table): increase table header contrast ([`428a185`](https://github.com/indielayer/ui/commit/428a185e8c9b27d20a9f5f7d64faa2ca246c48aa))
- style(select): secondary as default color ([`38ea2f3`](https://github.com/indielayer/ui/commit/38ea2f3ee6c84d7a2ef87ee596bdb860b1addb9a))
- style(button): switch filled disabled contrast ([`88615a9`](https://github.com/indielayer/ui/commit/88615a9fa5463eec11132bed586b8ab576d4f842))

## 1.10.0

### Minor Changes

- feat(select): allow to pass prefix and suffix for menuitem ([`52928a4`](https://github.com/indielayer/ui/commit/52928a4061caaa8c058067763785ae29c2533291))
- feat: add upload component ([#100](https://github.com/indielayer/ui/pull/100)) ([`30fdb2b`](https://github.com/indielayer/ui/commit/30fdb2b77c84ecc783fc6788fafcc716b692043e))
- feat(notifications): add pause-on-hover ([`b840ba7`](https://github.com/indielayer/ui/commit/b840ba7fabe277935bfed71191ebf967bce48fa7))
- feat(select): add truncate on multiple selection ([`b594848`](https://github.com/indielayer/ui/commit/b594848408e2d4f0d63187909ded170f7bb0c969))

### Patch Changes

- style(label): add asterisk on theme for required inputs ([`c17ac2d`](https://github.com/indielayer/ui/commit/c17ac2d96e4bca0f1215b80b3badd73fdec04edc))
- fix(modal): content width resize on open ([`2e95f8d`](https://github.com/indielayer/ui/commit/2e95f8da039748fb28686e34868e0b6f0c789e12))
- fix(form): errors type ([`6d95905`](https://github.com/indielayer/ui/commit/6d95905459d2155b2aacb1ff9b11a5288e5b85fb))
- fix(formgroup): missing blur fn ([`c299e05`](https://github.com/indielayer/ui/commit/c299e0594ed9b3f983572998f6e5efe2cda91202))
- fix(table): keep position after list updates ([`0fa8fb6`](https://github.com/indielayer/ui/commit/0fa8fb6250e364b8720d50d3de1468187f8833f9))
- style(select): move truncated counter to theme ([`c178e7e`](https://github.com/indielayer/ui/commit/c178e7e18a57e3439f81c3a343c2e1874d53bc8d))

## 1.9.3

### Patch Changes

- fix(Table): key prop id type ([#97](https://github.com/indielayer/ui/pull/97)) ([`1f0c7e9`](https://github.com/indielayer/ui/commit/1f0c7e987d642da04595b58f9ba3239fbc990db7))

## 1.9.2

### Patch Changes

- fix(table): selected use prop key ([#95](https://github.com/indielayer/ui/pull/95)) ([`ad3758d`](https://github.com/indielayer/ui/commit/ad3758dcb606c91d262b95b79700245838867f01))

## 1.9.1

### Patch Changes

- chore: update vue version to use defineModel ([#93](https://github.com/indielayer/ui/pull/93)) ([`a8c9c2a`](https://github.com/indielayer/ui/commit/a8c9c2a0bfabf5e7f6fda44ff41fb59561ccc19b))

## 1.9.0

### Minor Changes

- feat: add virtual list option to table and select ([#91](https://github.com/indielayer/ui/pull/91)) ([`4d0f63c`](https://github.com/indielayer/ui/commit/4d0f63c0ff9068146f3f15393378d069a8b9e169))

## 1.8.4

### Patch Changes

- fix(menuitem): link object ([#88](https://github.com/indielayer/ui/pull/88)) ([`b806d00`](https://github.com/indielayer/ui/commit/b806d006561869f72f04558d325b97b935e67b9c))

## 1.8.3

### Patch Changes

- fix(datepicker): template slots ([#86](https://github.com/indielayer/ui/pull/86)) ([`74f3a5d`](https://github.com/indielayer/ui/commit/74f3a5db9cb7dfcacaed4b3d99815abe7db5be6d))

## 1.8.2

### Patch Changes

- fix(select): tag remove when input disabled ([`9b9159e`](https://github.com/indielayer/ui/commit/9b9159e4b948abea4500b49041c02281c366c065))

## 1.8.1

### Patch Changes

- fix(inputtable): allow inputs to opt out of form registry ([`586bb72`](https://github.com/indielayer/ui/commit/586bb7281fa77a1aca442012fda040f2faab1887))

## 1.8.0

### Minor Changes

- feat(select): add filter action ([#78](https://github.com/indielayer/ui/pull/78)) ([`dfce93f`](https://github.com/indielayer/ui/commit/dfce93f01ebb4dcb06458ceddc745d1e7b64536a))

### Patch Changes

- fix(input): icon on top of text" ([`b27cc4d`](https://github.com/indielayer/ui/commit/b27cc4d92f9821ce03ca96d52fcabe847fb75559))
- fix(input): add step for type number ([`305f436`](https://github.com/indielayer/ui/commit/305f4365d95219c495d3eb3857d57e9c6046528d))

## 1.7.5

### Patch Changes

- chore(input): allow data attrs ([#76](https://github.com/indielayer/ui/pull/76)) ([`8899c98`](https://github.com/indielayer/ui/commit/8899c98e6a43321440dce5d3c84ed64dcc0c3d3a))

## 1.7.4

### Patch Changes

- fix(select): clear listeners on unmount ([#74](https://github.com/indielayer/ui/pull/74)) ([`5a37256`](https://github.com/indielayer/ui/commit/5a37256cc0f5c3f2a93ca5e6c9fd394f72970bc3))

## 1.7.3

### Patch Changes

- chore(modal): update examples and default size ([#72](https://github.com/indielayer/ui/pull/72)) ([`1ad8f6e`](https://github.com/indielayer/ui/commit/1ad8f6e6d14391cdabf4bd991080ee185cfe16cd))

## 1.7.2

### Patch Changes

- fix: modal handling 'full' size option. ([#70](https://github.com/indielayer/ui/pull/70)) ([`66bfe07`](https://github.com/indielayer/ui/commit/66bfe07e7366463f2937d07376cdb36ec963f23c))

## 1.7.1

### Patch Changes

- fix(MenuItem): router link to computed href ([#67](https://github.com/indielayer/ui/pull/67)) ([`50c7cf9`](https://github.com/indielayer/ui/commit/50c7cf9e30576b58d38ee56665f3f225b61d7ec8))

## 1.7.0

### Minor Changes

- feat(accordion): add change event
  feat(datepicker): update datepicker lib
  ([#65](https://github.com/indielayer/ui/pull/65)) ([`d11da23`](https://github.com/indielayer/ui/commit/d11da23436ce3127e4e898c8780ff6d5e6230b33))

### Patch Changes

- fix(table): empty view colspan ([#65](https://github.com/indielayer/ui/pull/65)) ([`d11da23`](https://github.com/indielayer/ui/commit/d11da23436ce3127e4e898c8780ff6d5e6230b33))

## 1.6.3

### Patch Changes

- fix(modal): center align and arrow navigation ([#63](https://github.com/indielayer/ui/pull/63)) ([`1fc6956`](https://github.com/indielayer/ui/commit/1fc695685c331dbce5b37e8522658ec8f5f7e5f2))

## 1.6.2

### Patch Changes

- fix(input): bind attrs
  feat(modal): position and slots
  docs: add search
  fix(inputable): default modelValue
  ([#60](https://github.com/indielayer/ui/pull/60)) ([`84b2320`](https://github.com/indielayer/ui/commit/84b2320e81e31d44e5d50dcff2e1af913e35c800))

## 1.6.1

### Patch Changes

- fix(datepicker): theme styles
  fix(slider): input width
  ([#58](https://github.com/indielayer/ui/pull/58)) ([`1d9e761`](https://github.com/indielayer/ui/commit/1d9e7614a7704ae84dbd7e6f12f256bf8287cf5a))

## 1.6.0

### Minor Changes

- feat: add qr code component ([#52](https://github.com/indielayer/ui/pull/52)) ([`a4bf36c`](https://github.com/indielayer/ui/commit/a4bf36c6c173427d9d03021f0b4a672d8d23ed48))
- feat: add datepicker component ([#57](https://github.com/indielayer/ui/pull/57)) ([`2823946`](https://github.com/indielayer/ui/commit/28239462fa59e701328e666705cb414bc24a7b6f))

### Patch Changes

- fix(formgroup): keyup space validate ([#56](https://github.com/indielayer/ui/pull/56)) ([`8c52a57`](https://github.com/indielayer/ui/commit/8c52a57338ca90d60217e10d634c038e5478e035))
- feat(menu): add minimal version ([#55](https://github.com/indielayer/ui/pull/55)) ([`812df36`](https://github.com/indielayer/ui/commit/812df362425f9953175499c97c77511cb5b13207))
- fix(carousel): bind total and current to slots ([#53](https://github.com/indielayer/ui/pull/53)) ([`76e3856`](https://github.com/indielayer/ui/commit/76e38567b1e9f893382cc685b604a91961c3e0b1))
- fix(button): ts link to as object ([#50](https://github.com/indielayer/ui/pull/50)) ([`12e90b7`](https://github.com/indielayer/ui/commit/12e90b76fbaa48e25c233995a3bdfd09b22d494e))
- feat(slider): input range refactor ([#54](https://github.com/indielayer/ui/pull/54)) ([`23dda94`](https://github.com/indielayer/ui/commit/23dda9414fe834723c035cac3cc0fc318480f75c))

## 1.5.2

### Patch Changes

- fix: default button types ([#44](https://github.com/indielayer/ui/pull/44)) ([`d54d0c5`](https://github.com/indielayer/ui/commit/d54d0c5b7cb1286afc6423deea0e7d97649e812a))
- style(base): adjust input footer height ([#42](https://github.com/indielayer/ui/pull/42)) ([`ad996a2`](https://github.com/indielayer/ui/commit/ad996a2bead2f8ed7ebc961906d5b12cccde8e7f))
- fix(nuxt): theme inject key ([#46](https://github.com/indielayer/ui/pull/46)) ([`46f475c`](https://github.com/indielayer/ui/commit/46f475c7fcbce774d3ed2d7746fded55e0b5bc8d))

## 1.5.1

### Patch Changes

- fix(modal): ignore popper popovers ([#40](https://github.com/indielayer/ui/pull/40)) ([`cb6e7fe`](https://github.com/indielayer/ui/commit/cb6e7febba67fcc50042bc6434588af60010abda))
- fix(button): icon alignment ([#40](https://github.com/indielayer/ui/pull/40)) ([`cb6e7fe`](https://github.com/indielayer/ui/commit/cb6e7febba67fcc50042bc6434588af60010abda))

## 1.5.0

### Minor Changes

- feat: add toggletip component ([#38](https://github.com/indielayer/ui/pull/38)) ([`27552a7`](https://github.com/indielayer/ui/commit/27552a7beb094c07913e017d34f4c8fe68018a88))
- feat(theme): secondary color
  feat(base): minor theme adjustments
  feat(modal): add persistent prop
  ([#38](https://github.com/indielayer/ui/pull/38)) ([`27552a7`](https://github.com/indielayer/ui/commit/27552a7beb094c07913e017d34f4c8fe68018a88))

### Patch Changes

- fix(tabs): remove spacing if default slot is empty ([#36](https://github.com/indielayer/ui/pull/36)) ([`c3be9fc`](https://github.com/indielayer/ui/commit/c3be9fc1dc4aa410c4ce0c11c372d9300856445b))

## 1.4.0

### Minor Changes

- fix(tab): update value
  chore: merge documentation inside ui
  feat(tab): add carbon block
  feat(form): add title and description
  fix(tab): dark mode
  feat: add stepper component
  feat(modal): add composed view
  feat: add formgroup component
  feat(checkbox): add indeterminate state
  ([#32](https://github.com/indielayer/ui/pull/32)) ([`e0f6980`](https://github.com/indielayer/ui/commit/e0f6980f5d4fde2a906579a20160cde5b0fc3c77))

## 1.3.0

### Minor Changes

- feat: add dynamic themefication
  style: add carbon theme
  ([#31](https://github.com/indielayer/ui/pull/31)) ([`1c80129`](https://github.com/indielayer/ui/commit/1c8012943bb9827c803e222da636d5e702564adb))
- feat: add hide-footer prop
  feat: add loader component
  refactor: popover with external lib
  feat: add carousel component
  ([#31](https://github.com/indielayer/ui/pull/31)) ([`1c80129`](https://github.com/indielayer/ui/commit/1c8012943bb9827c803e222da636d5e702564adb))

### Patch Changes

- refactor: change composables file names ([#29](https://github.com/indielayer/ui/pull/29)) ([`1f3b647`](https://github.com/indielayer/ui/commit/1f3b6470d2a23e09a954055863b104a514b835bb))

## 1.2.0

### Minor Changes

- fix: type module to enable es modules ([#27](https://github.com/indielayer/ui/pull/27)) ([`5623772`](https://github.com/indielayer/ui/commit/5623772e475f324518babded6f0c68900d7f6198))

## 1.1.0

### Minor Changes

- feat: improve types ([#25](https://github.com/indielayer/ui/pull/25)) ([`abf4262`](https://github.com/indielayer/ui/commit/abf4262a04639eb76b7cb3bbcac144623e2dd838))
- build: tree-shaking with preserveModules ([`4076456`](https://github.com/indielayer/ui/commit/4076456146733972f028defd6bdb801cbfe8f7b8))

### Patch Changes

- fix: menu-item href binding ([#24](https://github.com/indielayer/ui/pull/24)) ([`762b2d6`](https://github.com/indielayer/ui/commit/762b2d6278e66a021dce6e1317212a8de8882f87))
- fix: menu-item link colors ([#20](https://github.com/indielayer/ui/pull/20)) ([`da0f654`](https://github.com/indielayer/ui/commit/da0f6544359e244b427905424adc0cb10b5c10a0))
- fix: menu show collapseIcon ([`94bca69`](https://github.com/indielayer/ui/commit/94bca69ff38c206ff853727ab2834fde70309527))
- chore: update eslint dependencies ([#21](https://github.com/indielayer/ui/pull/21)) ([`aba42a9`](https://github.com/indielayer/ui/commit/aba42a97199797aa995f03918c4497e1e8214f15))

## 1.0.10

### Patch Changes

- [#15](https://github.com/indielayer/ui/pull/15) [`ef5b2ec`](https://github.com/indielayer/ui/commit/ef5b2ecd9d3eebcd180a7ff32057bfeffce8a184) Thanks [@jpntex](https://github.com/jpntex)! - Add TS export path

- [#17](https://github.com/indielayer/ui/pull/17) [`4acca6a`](https://github.com/indielayer/ui/commit/4acca6a4254af36f9c243006d6ecc2c7450102cd) Thanks [@jpntex](https://github.com/jpntex)! - Add Tailwind tone 950
  Fix colors documentation usage

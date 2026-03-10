import { defineNuxtModule, addPlugin, createResolver, addComponentsDir, addImportsDir, addVitePlugin } from '@nuxt/kit'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

// Module options TypeScript interface definition
export interface ModuleOptions {}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'my-module',
    configKey: 'myModule',
  },
  // Default configuration options of the Nuxt module
  defaults: {},
  setup(_options, _nuxt) {
    const { resolve } = createResolver(import.meta.url)

    // Do not add the extension since the `.ts` will be transpiled to `.mjs` after `npm run prepack`
    addPlugin(resolve('./runtime/plugin'))
    addComponentsDir({
      path: resolve('./runtime/components'),
      pathPrefix: false,
    })
    addImportsDir(resolve('./runtime/composables'))
    addVitePlugin(vanillaExtractPlugin())
  },
})

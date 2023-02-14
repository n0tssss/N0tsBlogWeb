import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = string
declare module "/Users/n0ts/Project/Vue/nuts-blog-web/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}
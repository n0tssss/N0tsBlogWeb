import type { NavigationGuard } from 'vue-router'
export type MiddlewareKey = "notfound"
declare module "/Users/n0ts/Projects/nuts-blog-web/node_modules/nuxt/dist/pages/runtime/composables" {
  interface PageMeta {
    middleware?: MiddlewareKey | NavigationGuard | Array<MiddlewareKey | NavigationGuard>
  }
}
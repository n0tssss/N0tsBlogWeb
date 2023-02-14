
import type { Defu } from 'defu'
import cfg0 from "/Users/n0ts/Project/Vue/nuts-blog-web/app.config"

declare const inlineConfig = {}
type ResolvedAppConfig = Defu<typeof inlineConfig, [typeof cfg0]>

declare module '@nuxt/schema' {
  interface AppConfig extends ResolvedAppConfig { }
}

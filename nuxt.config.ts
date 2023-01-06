/*
 * @Author: N0ts
 * @Date: 2022-11-17 19:24:36
 * @Description: nuxt 公共配置
 * https://nuxt.com/docs/api/configuration/nuxt-config
 * @FilePath: /nuts-blog-web/nuxt.config.ts
 * @Mail：mail@n0ts.cn
 */

export default defineNuxtConfig({
    runtimeConfig: {
        public: {
            apiBase: "https://blogapi.n0ts.cn/api"
        }
    }
});

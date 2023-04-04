/*
 * @Author: N0ts
 * @Date: 2022-11-17 19:24:36
 * @Description: nuxt 公共配置
 * https://nuxt.com/docs/api/configuration/nuxt-config
 * @FilePath: /nuts-blog-web/nuxt.config.ts
 * @Mail：mail@n0ts.cn
 */

export default defineNuxtConfig({
    app: {
        head: {
            charset: "UTF-8",
            viewport: "width=device-width, initial-scale=1.0"
        },
        // 页面过渡
        pageTransition: { name: "page", mode: "out-in" },
        cdnURL: "https://n0ts-1253450248.cos.ap-shanghai.myqcloud.com/n0ts-blog/"
    },
    css: ["@/assets/css/global.less", "@/assets/css/themes.less"]
});

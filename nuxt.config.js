/*
 * @Author: N0ts
 * @Date: 2022-10-12 09:51:00
 * @Description: nuxt 配置文件
 * @FilePath: /nuts-blog-web/nuxt.config.js
 * @Mail：mail@n0ts.cn
 */

export default {
    // Global page headers: https://go.nuxtjs.dev/config-head
    head: {
        title: "Nuts Blog",
        htmlAttrs: {
            lang: "zh-CN"
        },
        meta: [
            { charset: "utf-8" },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1"
            },
            { hid: "description", name: "description", content: "" },
            { name: "format-detection", content: "telephone=no" }
        ],
        link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }]
    },

    // Global CSS: https://go.nuxtjs.dev/config-css
    css: ["@/assets/css/global.less"],

    // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
    plugins: [],

    // Auto import components: https://go.nuxtjs.dev/config-components
    components: true,

    // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
    buildModules: [
        // https://go.nuxtjs.dev/typescript
        "@nuxt/typescript-build"
    ],

    // Modules: https://go.nuxtjs.dev/config-modules
    modules: ["@nuxtjs/axios", "@nuxtjs/style-resources"],

    styleResources: {
        less: ["./assets/css/global.less"]
    },

    // Build Configuration: https://go.nuxtjs.dev/config-build
    build: {}
};

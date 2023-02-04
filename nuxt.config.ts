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
            viewport: "width=device-width, initial-scale=1.0",
            title: "N0ts Blog",
            meta: [
                {
                    name: "description",
                    content:
                        "一只咸鱼努力尝试翻身制作的个人Blog，记录自己的学习日常与分享技术知识的小站"
                },
                {
                    name: "keywords",
                    content: "n0ts,nutssss,blog,坚果,博客,syg,tqy,xhj"
                }
            ]
        },
        // 页面过渡
        pageTransition: { name: "page", mode: "out-in" }
    },
    css: ["@/assets/css/global.less"]
});

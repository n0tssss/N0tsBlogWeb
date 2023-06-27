/*
 * @Author: N0ts
 * @Date: 2023-02-10 11:49:44
 * @Description: element ui plus
 * @FilePath: /nuts-blog-web/plugins/elementui-plus.ts
 * @Mail：mail@n0ts.top
 */

import { defineNuxtPlugin } from "#app";
import "element-plus/dist/index.full";
import ElementPlus from "element-plus";
import zhCn from "element-plus/dist/locale/zh-cn.mjs";
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.use(ElementPlus, {
        locale: zhCn
    });
});

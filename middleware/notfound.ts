/*
 * @Author: N0ts
 * @Date: 2023-02-23 17:43:36
 * @Description: 404 处理
 * @FilePath: /nuts-blog-web/middleware/notfound.ts
 * @Mail：mail@n0ts.cn
 */

export default defineNuxtRouteMiddleware((to, from) => {
    console.log("to：", to);
});

/*
 * @Author: N0ts
 * @Date: 2023-02-23 17:43:36
 * @Description: 404 处理
 * @FilePath: /nuts-blog-web/middleware/notfound.global.ts
 * @Mail：mail@n0ts.top
 */

export default defineNuxtRouteMiddleware((to, from) => {
    if (to.matched.length == 0) {
        return navigateTo("/404");
    }
});

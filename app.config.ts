/*
 * @Author: N0ts
 * @Date: 2023-01-06 11:38:47
 * @Description: 项目公共配置
 * @FilePath: /nuts-blog-web/app.config.ts
 * @Mail：mail@n0ts.cn
 */

export default defineAppConfig({
    baseAPI:
        process.env.NODE_ENV === "production"
            ? "https://blogapi.n0ts.cn/api/"
            : "http://localhost:8000/api/"
});

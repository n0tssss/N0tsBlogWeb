/*
 * @Author: N0ts
 * @Date: 2023-04-07 10:22:29
 * @Description: sitemap
 * @FilePath: /nuts-blog-web/static/sitemap.ts
 * @Mail：mail@n0ts.top
 */

const sitemap = {
    hostname: "https://blog.n0ts.top",
    cacheTime: 1,
    routes: async () => {
        const articleList: any = await $fetch(
            "https://blogapi.n0ts.top/api/pc/article/sitemap"
        );

        return articleList.data.map((item: any) => {
            return item.loc;
        });
    },
    defaults: {
        changefreq: "daily",
        priority: 1,
        lastmod: new Date().toISOString()
    }
};
export default sitemap;

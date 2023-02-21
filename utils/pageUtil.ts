/*
 * @Author: N0ts
 * @Date: 2023-02-21 15:36:11
 * @Description: 页面工具
 * @FilePath: /nuts-blog-web/utils/pageUtil.ts
 * @Mail：mail@n0ts.cn
 */

export default {
    /**
     * 滚动到顶部
     */
    scrollToTop() {
        document.querySelector("#__nuxt")?.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
};

/*
 * @Author: N0ts
 * @Date: 2023-02-21 15:36:11
 * @Description: 页面工具
 * @FilePath: /nuts-blog-web/utils/pageUtil.ts
 * @Mail：mail@n0ts.top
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
    },
    /**
     * 滚动到元素指定位置
     * @param top 高度
     */
    scrollToDom(dom: HTMLElement | null, sub: number) {
        const nuxtDom = document.querySelector("#__nuxt");
        if (!nuxtDom || !dom) return;
        nuxtDom.scrollTo({
            top: dom.getBoundingClientRect().top + nuxtDom.scrollTop - sub,
            behavior: "smooth"
        });
    }
};

/*
 * @Author: N0ts
 * @Date: 2023-02-15 10:49:01
 * @Description: 主题色配置
 * @FilePath: /nuts-blog-web/utils/themeUtil.ts
 * @Mail：mail@n0ts.cn
 */

function init() {
    let themeCache = window.localStorage.getItem("n0ts-blog-theme");
    if (!themeCache) {
        window.localStorage.setItem("n0ts-blog-theme", "light");
        themeCache = "light";
    }
    document.documentElement.setAttribute("theme", themeCache);
}

function setTheme(theme: string) {
    window.localStorage.setItem("n0ts-blog-theme", theme);
    init();
}

export default setTheme;

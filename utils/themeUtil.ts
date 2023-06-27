/*
 * @Author: N0ts
 * @Date: 2023-02-15 10:49:01
 * @Description: 主题色配置
 * @FilePath: /nuts-blog-web/utils/themeUtil.ts
 * @Mail：mail@n0ts.top
 */

const themeCache = ref<any>("");

function setLocalStorage(theme: string) {
    window.localStorage.setItem("n0ts-blog-theme", theme);
    themeCache.value = theme;
}

function load() {
    const cache = window.localStorage.getItem("n0ts-blog-theme");
    if (!cache) {
        setLocalStorage("light");
    }
    document.documentElement.setAttribute("theme", cache || "light");
}

function switchTheme() {
    themeCache.value = window.localStorage.getItem("n0ts-blog-theme");
    themeCache.value = themeCache.value === "light" ? "dark" : "light";
    setLocalStorage(themeCache.value);
    load();
}

export default {
    switchTheme,
    load,
    themeCache
};

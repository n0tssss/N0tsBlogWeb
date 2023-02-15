/*
 * @Author: N0ts
 * @Date: 2023-02-15 10:49:01
 * @Description: 主题色配置
 * @FilePath: /nuts-blog-web/utils/themeUtil.ts
 * @Mail：mail@n0ts.cn
 */

const themes: any = {
    light: [
        ["--theme-color", "#5fb4f1"],
        ["--background-color-1", "#FFFFFF"],
        ["--background-color-2", "#E2E4EA"],
        ["--background-color-transparent", "rgba(255, 255, 255, 0.75)"],
        ["--text-color", "#000000"],
        ["--link-color", "#26282e"],
        ["--border-color", "#cacaca"],
        ["--el-color-primary", "#5fb4f1", "important"],
        ["--el-fill-color", "#f0f2f5", "important"],
        ["--el-fill-color-light", "#f0f2f5", "important"],
        ["--el-text-color-primary", "#303133", "important"],
        ["--el-mask-color", "rgba(255, 255, 255, 0.9)", "important"]
    ],
    dark: [
        ["--theme-color", "#5fb4f1"],
        ["--background-color-1", "#33363b"],
        ["--background-color-2", "#242527"],
        ["--background-color-transparent", "rgba(41, 42, 43, 0.75)"],
        ["--text-color", "#e5e5e5"],
        ["--link-color", "#c9c9c9"],
        ["--border-color", "#b2b2b2"],
        ["--el-color-primary", "#5fb4f1", "important"],
        ["--el-fill-color", "#33363b", "important"],
        ["--el-fill-color-light", "#33363b", "important"],
        ["--el-text-color-primary", "#b2b2b2", "important"],
        ["--el-mask-color", "rgba(12, 12, 12, 0.9)", "important"]
    ]
};

function init() {
    let themeCache = window.localStorage.getItem("n0ts-blog-theme");
    if (!themeCache) {
        window.localStorage.setItem("n0ts-blog-theme", "light");
        themeCache = "light";
    }
    themes[themeCache].forEach((item: any) => {
        document.documentElement.style.setProperty(item[0], item[1], item[2]);
    });
}

function setTheme(theme: string) {
    window.localStorage.setItem("n0ts-blog-theme", theme);
    init();
}

export default setTheme;

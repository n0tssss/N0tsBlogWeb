/*
 * @Author: N0ts
 * @Date: 2023-03-30 11:31:59
 * @Description: 滚动动画
 * @FilePath: /nuts-blog-web/utils/scrollAnimationUtil.ts
 * @Mail：mail@n0ts.top
 */

import loading from "./loading";

/**
 * 给元素添加滚动动画
 * @param className 动画类名
 * @param scrollDomId 滚动 dom id
 */
export default function (className: string, scrollDomId: string) {
    getDoms(className, scrollDomId);
}

/**
 * 获取需要动画的 dom
 * @param className 动画类名
 * @param scrollDomId 滚动 dom id
 * @param result 动画元素
 */
function getDoms(
    className: string,
    scrollDomId: string,
    result: Array<Element> = []
) {
    // 获取 doms
    const animationDoms = document.querySelectorAll("." + className);
    // 获取滚动 dom
    const scrollDom = document.querySelector("#" + scrollDomId) as HTMLElement;

    // 如果有则添加监听事件
    if (animationDoms.length > 0 && scrollDom && !loading.value.state) {
        // 存入动画元素
        result.push(...animationDoms);

        // 添加滚动监听事件
        let lock = false;
        scrollDom.addEventListener("scroll", () => {
            if (lock) return;
            lock = true;
            checkDom(animationDoms, scrollDom, className);
            setTimeout(() => {
                lock = false;
            }, 50);
        });
        window.addEventListener("resize", () => {
            checkDom(animationDoms, scrollDom, className);
        });

        // 第一次调用
        checkDom(animationDoms, scrollDom, className);
        return;
    }

    // 如果没有则等待 50ms 再次获取
    setTimeout(() => {
        getDoms(className, scrollDomId, result);
    }, 50);
}

/**
 * 检测 dom 是否在可视区域内，如果在则添加动画类
 * @param animationDoms 动画 dom
 * @param scrollDom 滚动 dom
 * @param className 动画类名
 */
function checkDom(
    animationDoms: NodeListOf<Element>,
    scrollDom: HTMLElement,
    className: string
) {
    animationDoms.forEach((item) => {
        const dom = item as HTMLElement;
        const domTop = dom.getBoundingClientRect().top;
        const domBottom = dom.getBoundingClientRect().top + dom.offsetHeight;
        // 如果在可视区域内则添加动画类 -show
        if ((domTop - scrollDom.clientHeight) * domBottom < 0) {
            dom.classList.add(className + "-show");
        } else {
            dom.classList.remove(className + "-show");
        }
    });
}

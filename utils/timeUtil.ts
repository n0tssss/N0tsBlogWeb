/*
 * @Author: N0ts
 * @Date: 2023-02-10 10:44:10
 * @Description:
 * @FilePath: /nuts-blog-web/utils/timeUtil.ts
 * @Mail：mail@n0ts.top
 */
export default {
    /**
     * 获取时间差
     * @param date 时间，格式为 2018-11-19
     * @param dom dom 元素
     * @param beforeText 文案前面文字
     * @param afterText 文案后面文字
     * @param enter 是否换行
     * @returns beforeText + ${year}年${day}天${hour}小时${minute}分钟${second}秒 + afterText
     */
    getTimeDifference(
        date: string,
        dom: Element | null,
        beforeText: string,
        afterText: string,
        enter: boolean = false
    ) {
        if (!dom) return;

        setInterval(() => {
            const now = new Date();
            const lovexhj = new Date(date);
            const time = now.getTime() - lovexhj.getTime();
            const year = Math.floor(time / (1000 * 60 * 60 * 24 * 365));
            const day = Math.floor(
                (time % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24)
            );
            const hour = Math.floor(
                (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
            );
            const minute = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
            const second = Math.floor((time % (1000 * 60)) / 1000);
            dom.innerHTML = `${beforeText}${
                enter ? "<br />" : ""
            }${year}年${day}天${hour}小时${minute}分钟${second}秒${afterText}`;
        }, 1000);
    }
};

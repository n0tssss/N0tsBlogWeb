/*
 * @Author: N0ts
 * @Date: 2023-03-21 11:53:32
 * @Description: date 转换
 * @FilePath: /nuts-blog-web/plugins/v-date.ts
 * @Mail：mail@n0ts.top
 */
export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.directive("date", {
        mounted(el: HTMLElement) {
            const date = new Date(el.innerHTML);
            const year = date.getFullYear();
            const month = date.getMonth() + 1;
            const day = date.getDate();
            const hour = date.getHours();
            const minute = date.getMinutes();
            // 判断上午下午晚上凌晨
            let ampm = "";
            if (hour >= 0 && hour < 6) {
                ampm = "凌晨";
            } else if (hour >= 6 && hour < 12) {
                ampm = "上午";
            } else if (hour >= 12 && hour < 18) {
                ampm = "下午";
            } else if (hour >= 18 && hour < 24) {
                ampm = "晚上";
            }

            el.innerHTML = `${year}年${month}月${day}日 ${ampm}${hour}:${minute}`;

            // el.focus();
        }
    });
});

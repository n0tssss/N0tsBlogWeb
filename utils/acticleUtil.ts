/*
 * @Author: N0ts
 * @Date: 2023-02-09 16:01:05
 * @Description: 文章工具类
 * @FilePath: /nuts-blog-web/utils/acticleUtil.ts
 * @Mail：mail@n0ts.cn
 */

export default {
    /**
     * 获取文章内容中的图片
     * @param html html 内容
     * @returns 图片数组
     */
    getContentImgs(html: string) {
        console.log("1");
        console.log(html);

        const reg = /<img.*?(?:>|\/>)/gi;
        const imgList = html.match(reg);
        const imgs: Array<string> = [];
        if (imgList) {
            imgList.forEach((item: any) => {
                const src = item.match(/src=[\'\"]?([^\'\"]*)[\'\"]?/i);
                if (src && src[1]) {
                    imgs.push(src[1]);
                }
            });
        }
        return imgs;
    },
    // 获取文章内容中的文字，除去 html 标签，指定长度
    getContentText(html: string, length: number) {
        console.log("2");
        console.log("===========");

        const reg = /<[^>]+>/g;
        const text = html.replace(reg, "");
        if (text.length > length) {
            return text.substring(0, length) + "...";
        }
        return text;
    }
};

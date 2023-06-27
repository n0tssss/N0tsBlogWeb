/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:17:39
 * @Description: 文章 type
 * @FilePath: /nuts-blog-web/services/acticle/type.ts
 * @Mail：mail@n0ts.top
 */

import { IGetPageInfo } from "@/services/types/GetPageInfo";

// 获取文章参数
export interface IGetArticleList extends IGetPageInfo {
    /** @prop 作者（用户 ID） */
    author?: string;
    /** @prop 开始时间 */
    beginTime?: Date;
    /** @prop 分类 ID */
    classifyAlias?: string;
    /** @prop 结束时间 */
    endTime?: Date;
    /** @prop 文章 ID */
    id?: number;
    /** @prop 是否是草稿 */
    isDraft?: boolean;
    /** @prop 文章标题 */
    title?: string;
}

// 文章列表数据
export interface IArticle {
    /** @prop 标签 */
    articleTags: Array<{
        articleId: number;
        id: number;
        name: string;
        alias: string;
    }>;
    /** @prop 作者（用户 ID） */
    author: number;
    /** @prop 作者名字 */
    authorName: string;
    /** @prop 文章分类 ID */
    classifyId: number;
    /** @prop 文章分类名字 */
    classifyName: string;
    /** @prop 发布日期 */
    createTime: string;
    /** @prop 文章 ID */
    id: number;
    /** @prop 是否为草稿 */
    isDraft: boolean;
    /** @prop 访问密码 */
    password: boolean;
    /** @prop 文章标题 */
    title: string;
    /** @prop 修改日期 */
    updateTime: string;
    /** @prop 浏览量 */
    views: number;
    /** @prop 文章简介 */
    introduction: string;
    /** @prop 文章图片 */
    images: Array<string>;
    /** @prop 文章内容 */
    content: string;
}

/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:17:39
 * @Description: 文章 type
 * @FilePath: /nuts-blog-web/services/acticle/type.ts
 * @Mail：mail@n0ts.cn
 */

import { IGetPageInfo } from "@/services/types/GetPageInfo";

// 获取文章参数
export interface IActicleList extends IGetPageInfo {
    author?: string; // 作者（用户 ID）
    beginTime?: Date; // 开始时间
    classifyId?: number; // 分类 ID
    endTime?: Date; // 结束时间
    id?: number; // 文章 ID
    isDraft?: boolean; // 是否是草稿
    title?: string; // 文章标题
}

// 文章列表数据
export interface IActile {
    /** @pro 标签 */
    articleTags: string;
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
}

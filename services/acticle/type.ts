/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:17:39
 * @Description: 文章 type
 * @FilePath: /nuts-blog-web/services/acticle/type.ts
 * @Mail：mail@n0ts.cn
 */

import { IGetPageInfo } from "@/services/types/GetPageInfo";

export interface IActicleList extends IGetPageInfo {
    author?: string; // 作者（用户 ID）
    beginTime?: Date; // 开始时间
    classifyId?: number; // 分类 ID
    endTime?: Date; // 结束时间
    id?: number; // 文章 ID
    isDraft?: boolean; // 是否是草稿
    title?: string; // 文章标题
}

export interface IActile {
    articleTags: string;
    author: number;
    authorName: string;
    classifyId: number;
    classifyName: string;
    createTime: string;
    id: number;
    isDraft: boolean;
    password: boolean;
    title: string;
    updateTime: string;
    views: number;
}

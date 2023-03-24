import { IGetPageInfo } from "@/services/types/GetPageInfo";

export interface IGetComments extends IGetPageInfo {
    /** @prop 文章 ID */
    articleId: number;
    /** @prop 文章密码 */
    password?: string;
}

export interface IComment {
    /** @prop 评论 ID */
    id: number;
    /** @prop 评论内容 */
    content: string;
    /** @prop 评论者昵称 */
    nickName: string;
    /** @prop 评论者邮箱 */
    email: string;
    /** @prop 评论者网站 */
    url: string;
    /** @prop 评论者 IP */
    agent: string;
    /** @prop 评论时间 */
    createTime: string;
    /** @prop 子评论数据 */
    children: Array<IComment>;
}

export interface ISendComment {
    /** @prop 文章 ID */
    articleId: number;
    /** @prop 回复评论 ID（没有则为评论文章） */
    commentId?: number;
    /** @prop 评论内容 */
    content: string;
    /** @prop 访客邮箱 */
    email: string;
    /** @prop 访客名称 */
    nickName: string;
    /** @prop 文章密码 */
    password?: string;
    /** @prop 访客网站地址 */
    url: string;
}

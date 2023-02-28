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

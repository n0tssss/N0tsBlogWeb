/*
 * @Author: N0ts
 * @Date: 2023-02-06 16:34:55
 * @Description: 配置 type
 * @FilePath: /nuts-blog-web/services/configures/type.ts
 * @Mail：mail@n0ts.cn
 */

/**
 * 博客信息
 */
export interface IBlogInfo {
    /** @prop 博客标题 */
    blogTitle?: string;
    /** @prop 博客副标题 */
    blogSubTitle?: string;
    /** @prop 网站描述（SEO） */
    description?: string;
    /** @prop 网站 keywords */
    keywords?: string;
    /** @prop 建站起始时间 */
    createTime?: string;
    /** @prop 备案号 */
    beian?: string;
    /** @prop 备案跳转地址 */
    beianLink?: string;
    /** @prop 页脚代码 */
    footerCode?: string;
    /** @prop 网站图标 */
    favicon?: string;
    /** @prop 站长昵称 */
    adminName?: string;
    /** @prop 站长邮箱 */
    adminMail?: string;
    /** @prop 站长头像 */
    adminHeadImg?: string;
    /** @prop 站长介绍 */
    adminDescription?: string;
    /** @prop 站长社交链接 */
    adminLinks?: string;
    /** @prop 站长另一半 */
    adminLoveName?: string;
    /** @prop 站长另一半 QQ */
    adminLoveQQ?: string;
    /** @prop 站长 QQ */
    adminQQ?: string;
}

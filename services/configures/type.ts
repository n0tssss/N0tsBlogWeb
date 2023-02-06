/*
 * @Author: N0ts
 * @Date: 2023-02-06 16:34:55
 * @Description: 配置 type
 * @FilePath: /nuts-blog-web/services/configures/type.ts
 * @Mail：mail@n0ts.cn
 */

export interface IConfigures {
    /** @prop 配置 id */
    id: number;
    /** @prop 配置名 */
    name: string;
    /** @prop 配置介绍 */
    introduce: string;
    /** @prop 配置值 */
    value: string;
}

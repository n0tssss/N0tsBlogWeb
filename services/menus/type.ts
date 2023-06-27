/*
 * @Author: N0ts
 * @Date: 2023-02-08 09:34:46
 * @Description: 菜单类型
 * @FilePath: /nuts-blog-web/services/menus/type.ts
 * @Mail：mail@n0ts.top
 */

export interface IMenus {
    id: number;
    groupId: number;
    name: string;
    url: string;
    parentId: number;
    createdTime: Date;
    children: Array<IMenus>;
    isLocalLink: boolean;
}

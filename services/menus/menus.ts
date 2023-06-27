/*
 * @Author: N0ts
 * @Date: 2023-02-08 09:31:48
 * @Description: 菜单 api
 * @FilePath: /nuts-blog-web/services/menus/menus.ts
 * @Mail：mail@n0ts.top
 */

import http from "@/services/request";
import * as type from "./type";

export default {
    /**
     * 获取菜单列表
     * @param mark 菜单组标识
     * @returns 菜单列表
     */
    getList(mark: "header" | "footer" | "side") {
        return http<Array<type.IMenus>>({
            url: `/api/pc/menus/${mark}`,
            method: "GET"
        });
    }
};

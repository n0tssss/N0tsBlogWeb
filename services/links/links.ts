/*
 * @Author: N0ts
 * @Date: 2023-03-29 11:16:21
 * @Description: link api
 * @FilePath: /nuts-blog-web/services/links/links.ts
 * @Mail：mail@n0ts.top
 */

import http from "@/services/request";
import * as type from "./type";

export default {
    /**
     * 获取文章列表
     */
    getList() {
        return http<Array<type.ILinks>>({
            url: "/api/pc/links",
            method: "GET"
        });
    }
};

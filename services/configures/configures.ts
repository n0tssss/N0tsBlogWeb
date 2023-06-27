/*
 * @Author: N0ts
 * @Date: 2023-02-06 16:29:56
 * @Description: 配置 api
 * @FilePath: /nuts-blog-web/services/configures/configures.ts
 * @Mail：mail@n0ts.top
 */

import http from "@/services/request";
import * as type from "./type";

export default {
    /**
     * 获取配置
     * @param name 配置名
     * @returns 配置信息
     */
    getBlogInfo() {
        return http<type.IBlogInfo>({
            url: "/api/pc/configures",
            method: "GET"
        });
    }
};

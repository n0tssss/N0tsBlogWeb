/*
 * @Author: N0ts
 * @Date: 2023-02-06 16:29:56
 * @Description: 配置 api
 * @FilePath: /nuts-blog-web/services/configures/configures.ts
 * @Mail：mail@n0ts.cn
 */

import http from "@/services/request";
import * as type from "./type";

export default {
    /**
     * 获取配置
     * @param name 配置名
     * @returns 配置信息
     */
    get(name: string) {
        return http<type.IConfigures>({
            url: "/api/pc/configures",
            method: "GET",
            params: {
                name
            }
        });
    }
};

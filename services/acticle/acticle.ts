/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:13:43
 * @Description: 文章 api
 * @FilePath: /nuts-blog-web/services/acticle/acticle.ts
 * @Mail：mail@n0ts.cn
 */

import http from "@/services/request";
import * as type from "./type";
import PageInfo from "@/services/types/PageInfo";

export default {
    /**
     * 获取文章列表
     */
    getList(params?: type.IActicleList) {
        return http<PageInfo<type.IActile>>({
            url: "/api/pc/article",
            method: "GET",
            params
        });
    },
    /**
     * 获取文章详情
     * @param id 文章 id
     * @param password 文章密码（可选）
     * @returns 文章内容
     */
    get(id: string, password?: string) {
        return http<type.IActile>({
            url: "/api/pc/article/info",
            method: "GET",
            params: {
                id: id.split(".")[0],
                password
            }
        });
    }
};

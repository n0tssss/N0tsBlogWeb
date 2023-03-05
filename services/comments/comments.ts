/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:13:43
 * @Description: 评论 api
 * @FilePath: /nuts-blog-web/services/comments/comments.ts
 * @Mail：mail@n0ts.cn
 */

import http from "@/services/request";
import * as type from "./type";
import PageInfo from "@/services/types/PageInfo";

export default {
    /**
     * 获取文章下评论列表
     */
    get(params: type.IGetComments) {
        return http<PageInfo<type.IComment>>({
            url: "/api/pc/comment",
            method: "GET",
            params
        });
    }
};

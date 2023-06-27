/*
 * @Author: N0ts
 * @Date: 2023-01-12 13:13:43
 * @Description: 评论 api
 * @FilePath: /nuts-blog-web/services/comments/comments.ts
 * @Mail：mail@n0ts.top
 */

import http from "@/services/request";
import * as type from "./type";
import PageInfo from "@/services/types/PageInfo";
const url = "/api/pc/comment";

export default {
    /**
     * 获取文章下评论列表
     */
    get(params: type.IGetComments) {
        return http<PageInfo<type.IComment>>({
            url,
            method: "GET",
            params
        });
    },
    /**
     * 评论
     * @param body 评论内容
     * @returns 评论结果
     */
    send(body: type.ISendComment) {
        return http({
            url,
            method: "POST",
            body
        });
    }
};

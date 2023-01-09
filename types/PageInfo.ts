/*
 * @Author: N0ts
 * @Date: 2023-01-09 15:58:08
 * @Description: 分页响应
 * @FilePath: /nuts-blog-web/types/pageInfo.ts
 * @Mail：mail@n0ts.cn
 */

import { _AsyncData } from "nuxt/dist/app/composables/asyncData";

export default class PageInfo<T> {
    pageIndex: number = 1;
    pageSize: number = 30;
    rows: Array<T> = [];
    totalPage: number = 0;
    totalSize: number = 0;

    /**
     * 分页响应映射
     * @param data 响应体
     */
    mapResponse(data: any) {
        this.pageIndex = data.pageIndex;
        this.pageSize = data.pageSize;
        this.rows = data.rows;
        this.totalPage = data.totalPage;
        this.totalSize = data.totalSize;
    }
}

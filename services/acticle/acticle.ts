import http from "@/services/request";
import * as type from "./type";

export default {
    /**
     * 获取文章列表
     * @returns
     */
    getList(param?: type.IActicleList) {
        return http.get("/api/pc/article", param);
    }
};

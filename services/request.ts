/*
 * @Author: N0ts
 * @Date: 2023-01-08 14:19:25
 * @Description: api 配置
 * @FilePath: /nuts-blog-web/services/request.ts
 * @Mail：mail@n0ts.cn
 */

import { ElLoading } from "element-plus";

/**
 * 请求参数
 */
interface IUseFetchOptions {
    key?: string;
    query?: URLSearchParams;
    headers?: HeadersInit;
    baseURL?: string;
    server?: boolean;
    lazy?: boolean;
    immediate?: boolean;
}

interface HttpConfig {
    url: string;
    method: "GET" | "POST" | "PUT" | "DELETE";
    params?: any;
    body?: any;
    options?: IUseFetchOptions;
    errorCallBack?: Function;
}

/**
 * 响应体
 */
interface IResponse<T> {
    code: number;
    data: T;
    msg: string;
}

let loading: any = null;
const loadingDelayTime = 500;

/**
 * 请求配置
 * @param config 请求参数
 * @returns 请求响应
 */
export default async function http<T>(config: HttpConfig) {
    const appConfig = useAppConfig();
    config.url = appConfig.baseAPI + config.url;

    const responseData = await useFetch<IResponse<T>>(config.url, {
        ...config,
        ...config.options,
        onRequest({ request, options }) {
            // options.headers = options.headers || {};
            // options.headers.authorization = "...";
            // loading = ElLoading.service({
            //     lock: true,
            //     body: true,
            //     text: "全力加载中...",
            //     fullscreen: true
            // });
        },
        onRequestError({ request, options, error }) {},
        onResponse({ request, response, options }) {
            // if (loading) {
            //     setTimeout(() => {
            //         loading.close();
            //     }, loadingDelayTime);
            // }
            return response._data;
        },
        onResponseError({ request, response, options }) {
            if (config.errorCallBack) {
                config.errorCallBack(response);
            }
        }
    });

    return {
        ...responseData,
        data: computed(() => responseData.data.value?.data)
    };
}

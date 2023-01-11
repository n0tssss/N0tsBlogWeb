/*
 * @Author: N0ts
 * @Date: 2023-01-08 14:19:25
 * @Description: api 配置
 * @FilePath: /nuts-blog-web/server/index.ts
 * @Mail：mail@n0ts.cn
 */

/**
 * 请求参数
 */
interface IUseFetchOptions {
    key?: string;
    method?: string;
    query?: URLSearchParams;
    params?: URLSearchParams;
    body?: RequestInit["body"] | Record<string, any>;
    headers?: HeadersInit;
    baseURL?: string;
    server?: boolean;
    lazy?: boolean;
    immediate?: boolean;
}

/**
 * 响应体
 */
interface IResponse<T> {
    code: number;
    data: T;
    msg: string;
}

/**
 * 请求
 * @param url 请求地址
 * @param options 请求参数
 * @param errorCallBack 错误回调
 * @returns 请求响应
 */
async function http<T>(
    url: string,
    options?: IUseFetchOptions,
    errorCallBack?: Function
) {
    const appConfig = useAppConfig();
    url = appConfig.baseAPI + url;

    const responseData = await useFetch<IResponse<T>>(url, {
        ...options,
        onRequest({ request, options }) {
            // options.headers = options.headers || {};
            // options.headers.authorization = "...";
        },
        onRequestError({ request, options, error }) {},
        onResponse({ request, response, options }) {
            return response._data;
        },
        onResponseError({ request, response, options }) {
            if (errorCallBack) {
                errorCallBack(response);
            }
        }
    });

    return {
        ...responseData.data.value?.data,
        handle: responseData
    };
}

export default {
    get(url: string, options?: IUseFetchOptions, errorCallBack?: Function) {
        return http(url, options, errorCallBack);
    }
};

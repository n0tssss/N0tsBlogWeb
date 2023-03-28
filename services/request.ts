/*
 * @Author: N0ts
 * @Date: 2023-01-08 14:19:25
 * @Description: api 配置
 * @FilePath: /nuts-blog-web/services/request.ts
 * @Mail：mail@n0ts.cn
 */

import loading from "@/utils/loading";
import { ElNotification } from "element-plus";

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
    // method: "GET" | "POST" | "PUT" | "DELETE";
    method: any;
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

/**
 * 请求配置
 * @param config 请求参数
 * @returns 请求响应
 */
export default async function http<T>(config: HttpConfig): Promise<T> {
    const appConfig = useAppConfig();
    config.url = appConfig.baseAPI + config.url;

    return new Promise<T>(async (resolve, reject) => {
        const responseData = (
            await useFetch<IResponse<T>>(config.url, {
                ...config,
                ...config.options,
                onRequest({ request, options }) {
                    // options.headers = options.headers || {};
                    // options.headers.authorization = "...";
                    loading.value.state = true;
                },
                onRequestError({ request, options, error }) {},
                onResponse({ request, response, options }) {
                    if (loading.value.state) {
                        setTimeout(() => {
                            loading.value.state = false;
                        }, loading.value.delay);
                    }

                    return response._data;
                },
                onResponseError({ request, response, options }) {
                    console.log("报错了");

                    if (config.errorCallBack) {
                        config.errorCallBack(response);
                    }
                }
            })
        ).data.value as IResponse<T>;

        if (responseData.code == 400) {
            ElNotification.warning(responseData.msg);
            return reject(responseData);
        }

        return resolve(responseData.data);
    });
}

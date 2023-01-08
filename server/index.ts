/*
 * @Author: N0ts
 * @Date: 2023-01-08 14:19:25
 * @Description: api 配置
 * @FilePath: /nuts-blog-web/server/index.ts
 * @Mail：mail@n0ts.cn
 */

const appConfig = useAppConfig();

type UseFetchOptions = {
    key?: string;
    method?: string;
    query?: URLSearchParams;
    params?: URLSearchParams;
    body?: RequestInit["body"] | Record<string, any>;
    headers?: { key: string; value: string }[];
    baseURL?: string;
    server?: boolean;
    lazy?: boolean;
    immediate?: boolean;
};

export default function http(url: string, options: UseFetchOptions) {
    return new Promise(async (resolve, reject) => {
        const { data, pending, error, refresh } = await useFetch(url, {
            onRequest({ request, options }) {
                // options.headers = options.headers || {};
                // options.headers.authorization = "...";
            },
            onRequestError({ request, options, error }) {},
            onResponse({ request, response, options }) {
                return response._data;
            },
            onResponseError({ request, response, options }) {}
        });
    });
}

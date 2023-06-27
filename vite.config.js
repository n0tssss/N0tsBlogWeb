/*
 * @Author: N0ts
 * @Date: 2023-01-06 14:51:41
 * @Description: vite 配置
 * @FilePath: /nuts-blog-web/vite.config.js
 * @Mail：mail@n0ts.top
 */

import path from "path";

export default {
    css: {
        preprocessorOptions: {
            less: {
                javascriptEnabled: true,
                additionalData: `@import "${path.resolve(
                    __dirname,
                    "assets/css/global.less"
                )}";`
            }
        }
    }
};

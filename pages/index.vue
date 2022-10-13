<!--
 * @Author: N0ts
 * @Date: 2022-10-12 09:51:00
 * @Description: 首页
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div>
        {{ title }}
        <HeaderBar />
    </div>
</template>

<script>
export default {
    data() {
        return {
            title: "123"
        };
    },
    asyncData() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve({
                    title: "test"
                });
            }, 1000);
        });
    }
};
</script>

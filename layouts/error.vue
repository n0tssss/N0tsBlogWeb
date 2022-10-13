<!--
 * @Author: N0ts
 * @Date: 2022-10-13 15:35:31
 * @Description: 404
 * @FilePath: /nuts-blog-web/layouts/error.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div class="container">
        <h1 v-if="error.statusCode === 404">页面不存在</h1>
        <h1 v-else>应用发生错误异常</h1>
        <nuxt-link to="/">首 页</nuxt-link>
    </div>
</template>

<script>
export default {
    props: ["error"]
};
</script>

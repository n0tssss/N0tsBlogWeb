<!--
 * @Author: N0ts
 * @Date: 2023-01-06 11:45:48
 * @Description: home
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div>123</div>
</template>

<script setup lang="ts">
useHead({
    // title: "文章页面",
    titleTemplate: (titleChunk) => {
        return `${titleChunk} - 最爱冰激凌`;
    },
    meta: [{ name: "description", content: "My amazing site." }]
});
</script>

<style scoped lang="less">
div {
    color: @test;
}
</style>

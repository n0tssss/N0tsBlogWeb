<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 分类页面
 * @FilePath: /nuts-blog-web/pages/category/[id].vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div>
        <div>分类：{{ route.params.id }}</div>
        <NuxtLink to="/">返回首页</NuxtLink>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();

useHead({
    // title: "文章页面",
    titleTemplate: "分类页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }]
});
</script>

<style scoped lang="less"></style>

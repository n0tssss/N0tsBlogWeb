<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 文章
 * @FilePath: /nuts-blog-web/pages/[id].vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div>
        <div>内容：{{ route.params.id }}</div>
        <NuxtLink to="/">返回首页</NuxtLink>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";

const route = useRoute();

useHead({
    // title: "文章页面",
    titleTemplate: "文章页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }]
});

// const { data: article } = await http.acticle.get(route.params.id);
</script>

<style scoped lang="less"></style>

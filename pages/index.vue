<!--
 * @Author: N0ts
 * @Date: 2023-01-06 11:45:48
 * @Description: home
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div>
        <main>首页</main>
        <NuxtLink to="/article">文章</NuxtLink>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";

useHead({
    titleTemplate: "%s - 最爱冰激凌"
});

/**
 * 获取文章列表
 */
const acticleList = ref();
async function getArticleList() {
    acticleList.value = await http.acticle.getList();
    console.log("🚀 文章列表 | acticleList.value", acticleList.value);
}
getArticleList();
</script>

<style scoped lang="less"></style>

<!--
 * @Author: N0ts
 * @Date: 2023-01-06 11:45:48
 * @Description: home
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <main>首页</main>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import http from "@/services/index";
import PageInfo from "@/services/types/PageInfo";

useHead({
    titleTemplate: "%s - 最爱冰激凌"
});

/**
 * 获取文章列表
 */
const artileListData = reactive(new PageInfo());
async function getArticleList() {
    artileListData.mapResponse(await http.acticle.getList());
    console.log("🚀 文章列表 | artileListData", artileListData);
}
getArticleList();
</script>

<style scoped lang="less"></style>

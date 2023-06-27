<!--
 * @Author: N0ts
 * @Date: 2023-02-23 16:20:04
 * @Description: 搜索页
 * @FilePath: /nuts-blog-web/pages/search.vue
 * @Mail：mail@n0ts.top
-->

<template>
    <div id="search">
        <ArticleListCom :articleSearch="articleSearch" />
    </div>
</template>

<script setup lang="ts">
import * as articleType from "@/services/acticle/type";

const route = useRoute();
const articleSearch = reactive<articleType.IGetArticleList>({
    title: route.query.s?.toString(),
    pageSize: 10
});
</script>

<style scoped lang="less"></style>

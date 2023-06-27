<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 分类页面
 * @FilePath: /nuts-blog-web/pages/category/[id].vue
 * @Mail：mail@n0ts.top
-->
<template>
    <div id="category">
        <ArticleListCom :articleSearch="articleSearch" />
    </div>
</template>

<script setup lang="ts">
import * as articleType from "@/services/acticle/type";

const route = useRoute();

useHead({
    // title: "文章页面",
    titleTemplate: "分类页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }]
});

/**
 * 获取文章搜索列表
 */
const articleSearch = reactive<articleType.IGetArticleList>({
    classifyAlias: route.params.id.toString(),
    pageSize: 10
});
</script>

<style scoped lang="less"></style>

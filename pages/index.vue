<!--
 * @Author: N0ts
 * @Date: 2023-01-06 11:45:48
 * @Description: home
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.top
-->

<template>
    <div id="articleBody">
        <ArticleListCom :articleSearch="articleSearch" />
    </div>
</template>

<script setup lang="ts">
import * as articleType from "@/services/acticle/type";

const articleSearch = reactive<articleType.IGetArticleList>({
    pageSize: 20
});
</script>

<style scoped lang="less"></style>

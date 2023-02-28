<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 分类页面
 * @FilePath: /nuts-blog-web/pages/category/[id].vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div id="category">
        <div v-if="articleList">
            <div v-if="articleList.rows.length > 0">
                <p class="searchText">
                    “{{ articleList.rows[0].classifyName }}” 分类一共有
                    {{ articleList.totalSize }}
                    篇文章
                </p>
                <div id="articleList">
                    <nuxt-link
                        v-for="(article, index) in articleList.rows"
                        :key="index"
                        :to="'/' + article.id + '.html'"
                    >
                        <div class="dot"></div>
                        <p class="title" v-html="article.title"></p>
                        <div
                            class="img"
                            v-if="
                                article.images.length > 0 &&
                                article.images[0] != ''
                            "
                        >
                            <img
                                :src="article.images[0]"
                                :alt="article.images[0]"
                            />
                        </div>
                        <p class="introduction">{{ article.introduction }}</p>
                    </nuxt-link>
                    <el-pagination
                        v-if="articleList"
                        background
                        layout="prev, pager, next"
                        :page-count="articleList.totalPage"
                        v-model:current-page="articleSearch.pageIndex"
                        @current-change="getSearchResult"
                    />
                </div>
            </div>
            <div v-else>
                <p class="searchText">此分类暂时没有文章哦~</p>
                <nuxt-link to="/">返回首页</nuxt-link>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import * as articleType from "@/services/acticle/type";

const route = useRoute();

onMounted(() => {
    getSearchResult();
});

useHead({
    // title: "文章页面",
    titleTemplate: "分类页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }]
});

watch(
    () => route.params.id,
    () => {
        articleSearch.title = route.params.id.toString();
        getSearchResult();
    }
);

/**
 * 获取文章搜索列表
 */
const articleList = ref();
const articleSearch = reactive<articleType.IGetArticleList>({
    classifyAlias: route.params.id.toString(),
    pageSize: 10
});
async function getSearchResult() {
    const { data } = await http.acticle.getList(articleSearch);
    articleList.value = data.value;
    console.log("🚀 分类数据 | articleList.value:", articleList.value);
}
</script>

<style scoped lang="less">
#category {
    padding-left: 30px;
    box-sizing: border-box;

    .searchText {
        font-size: 20px;
        font-weight: 600;
        margin-top: 20px;
        margin-bottom: 20px;
    }
}
</style>

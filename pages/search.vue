<!--
 * @Author: N0ts
 * @Date: 2023-02-23 16:20:04
 * @Description: 搜索页
 * @FilePath: /nuts-blog-web/pages/search.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div id="search">
        <div v-if="articleList">
            <p class="searchText">
                “<span style="color: red">{{ route.query.s }}</span
                >” 的搜索结果共有：{{ articleList.totalSize }}
                个
            </p>
            <div id="articleList">
                <nuxt-link
                    v-for="(article, index) in articleList?.rows"
                    :key="index"
                    :to="article.id + '.html'"
                >
                    <div class="dot"></div>
                    <p class="title" v-html="article.title"></p>
                    <div
                        class="img"
                        v-if="
                            article.images.length > 0 && article.images[0] != ''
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
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import * as articleType from "@/services/acticle/type";

const route = useRoute();

onMounted(() => {
    getSearchResult();
});

const articleSearch = reactive<articleType.IGetArticleList>({
    title: route.query.s?.toString(),
    pageSize: 10
});

watch(
    () => route.query.s,
    () => {
        articleSearch.title = route.query.s?.toString();
        getSearchResult();
    }
);

/**
 * 获取文章搜索列表
 */
const articleList = ref();
async function getSearchResult() {
    const { data } = await http.acticle.getList(
        JSON.parse(JSON.stringify(articleSearch))
    );
    articleList.value = data.value;
    console.log("🚀 搜索结果 | articleList.value:", articleList.value);
}
</script>

<style scoped lang="less">
#search {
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

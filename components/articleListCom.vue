<!--
 * @Author: N0ts
 * @Date: 2023-03-01 14:01:29
 * @Description: 文章列表
 * @FilePath: /nuts-blog-web/components/articleListCom.vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div id="articleList">
        <p class="searchText" v-if="articleList && props.articleSearch?.title">
            “<span style="color: red">{{ props.articleSearch?.title }}</span
            >” 的搜索结果共有：{{ articleList?.totalSize }}
            个
        </p>
        <p
            class="searchText"
            v-if="articleList && props.articleSearch?.classifyAlias"
        >
            “{{ articleList.rows[0].classifyName }}” 分类一共有
            {{ articleList.totalSize }}
            篇文章
        </p>
        <nuxt-link
            v-for="(article, index) in articleList?.rows"
            :key="index"
            :to="article.id + '.html'"
        >
            <div class="dot"></div>
            <p class="title" v-html="article.title"></p>
            <div
                class="img"
                v-if="article.images.length > 0 && article.images[0] != ''"
            >
                <img :src="article.images[0]" :alt="article.images[0]" />
            </div>
            <p class="introduction">{{ article.introduction }}</p>
        </nuxt-link>
        <el-pagination
            v-if="articleList"
            background
            layout="prev, pager, next, total"
            :page-count="articleList.totalPage"
            :total="articleList.totalSize"
            v-model:current-page="articleSearch.pageIndex"
        />
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import * as articleType from "@/services/acticle/type";
import pageUtil from "@/utils/pageUtil";

const route = useRoute();

const props = defineProps<{
    articleSearch?: articleType.IGetArticleList;
}>();

/**
 * 获取文章列表
 */
console.log(props.articleSearch);
const articleSearch = reactive<articleType.IGetArticleList>(
    props.articleSearch ? props.articleSearch : {}
);
const articleList = await http.acticle.getList(articleSearch);
console.log("🚀 文章列表 | articleList", articleList);

/**
 * 翻页滚到顶部
 */
watch(
    () => articleSearch.pageIndex,
    () => {
        pageUtil.scrollToTop();
    }
);

watch(
    () => route.query.s,
    () => {
        articleSearch.title = route.query.s?.toString();
        articleSearch.pageIndex = 1;
    }
);

watch(
    () => articleSearch.classifyAlias,
    () => {
        articleSearch.pageIndex = 1;
    }
);
</script>

<style scoped lang="less">
#articleList {
    margin-left: 30px;

    .searchText {
        font-size: 20px;
        font-weight: 600;
        margin-top: 20px;
        margin-bottom: 20px;
    }

    > a {
        display: block;
        color: var(--text-color);
        background-color: var(--background-color-1);
        padding: 20px 30px;
        border-radius: 20px;
        margin-bottom: 50px;
        position: relative;
        box-shadow: 3px 3px 3px rgba(0, 0, 0, 0.2);

        &:hover {
            transform: translateY(-10px);
            box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
        }

        .title {
            font-size: 1.4rem;
            font-weight: bold;
            padding-bottom: 10px;
            margin-bottom: 20px;
            border-bottom: 1px solid var(--border-color);
        }

        .img {
            width: 100%;
            height: 200px;
            overflow: hidden;
            display: flex;
            align-items: center;

            img {
                width: 100%;
                object-fit: cover;
            }
        }

        .introduction {
            font-weight: 300;
            margin-top: 10px;
        }
    }

    .dot {
        position: absolute;
        top: 30px;
        left: 0;
        width: 10px;
        height: 10px;
        background-color: var(--background-color-2);
        transform: translateX(-50%);
        border-radius: 50%;
        box-shadow: 0 0 0 5px var(--theme-color),
            0 0 0 10px var(--background-color-1);

        &::after {
            content: "";
            display: block;
            width: 20px;
            height: 13px;
            border-radius: 20px 0 0;
            border-left: 2px solid var(--background-color-1);
            border-top: 2px solid var(--background-color-1);
            position: absolute;
            left: -27px;
            top: 5px;
        }
    }
}
</style>

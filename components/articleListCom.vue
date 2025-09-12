<!--
 * @Author: N0ts
 * @Date: 2023-03-01 14:01:29
 * @Description: 文章列表
 * @FilePath: /nuts-blog-web/components/articleListCom.vue
 * @Mail：mail@n0ts.top
-->
<template>
    <div id="articleList">
        <!-- 侧边分割线 -->
        <div id="splitLine"></div>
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
        <div class="articleBox waterfall">
            <div v-for="(item1, index1) in articleWaterfall" :key="index1">
                <nuxt-link
                    v-for="(article, index) in item1"
                    :key="index"
                    :to="'/' + article.id + '.html'"
                    class="articleLink scroll-animation"
                >
                    <div>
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
                    </div>
                </nuxt-link>
            </div>
        </div>
        <div class="articleBox articleRow">
            <nuxt-link
                v-for="(article, index) in articleList?.rows"
                :key="index"
                :to="article.id + '.html'"
                class="articleLink scroll-animation"
            >
                <div>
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
                </div>
            </nuxt-link>
        </div>
        <el-pagination
            v-if="articleList"
            background
            layout="prev, pager, next"
            :page-count="articleList.totalPage"
            :total="articleList.totalSize"
            v-model:current-page="articleSearch.pageIndex"
            size="small"
        />
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import * as articleType from "@/services/acticle/type";
import pageUtil from "@/utils/pageUtil";
import scrollAnimationUtil from "@/utils/scrollAnimationUtil";

onMounted(() => {
    scrollAnimationUtil("scroll-animation", "__nuxt");
});

const route = useRoute();

const props = defineProps<{
    articleSearch?: articleType.IGetArticleList;
}>();

/**
 * 获取文章列表
 */
const articleSearch = reactive<articleType.IGetArticleList>(
    props.articleSearch ? props.articleSearch : {}
);
const articleList = await http.acticle.getList(articleSearch);
const articleWaterfall = ref<Array<Array<articleType.IArticle>>>([[], []]);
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

/**
 * 搜索关键字重置分页数据
 */
watch(
    () => route.query.s,
    () => {
        articleSearch.title = route.query.s?.toString();
        articleSearch.pageIndex = 1;
    }
);

/**
 * 搜索分类重置分页数据
 */
watch(
    () => articleSearch.classifyAlias,
    () => {
        articleSearch.pageIndex = 1;
    }
);

/**
 * 文章瀑布流处理，拆成俩数组
 */
watch(
    () => articleList.value,
    () => {
        articleWaterfall.value = [[], []];
        articleList.value?.rows.forEach((item, i) => {
            if (i % 2 == 0) {
                articleWaterfall.value[0].push(item);
            } else {
                articleWaterfall.value[1].push(item);
            }
        });
    },
    {
        immediate: true
    }
);
</script>

<style scoped lang="less">
#splitLine {
    position: absolute;
    top: 0;
    left: -32px;
    height: 100%;
    width: 2px !important;
    height: 100%;
    background-image: linear-gradient(
        to bottom,
        var(--background-color-2),
        var(--background-color-1) 50px 90%,
        var(--background-color-2)
    );
    box-shadow: none !important;
}

#articleList {
    margin-left: 30px;
    position: relative;

    .searchText {
        font-size: 20px;
        font-weight: 600;
        margin-top: 20px;
        margin-bottom: 20px;
    }

    .articleBox {
        display: flex;
        justify-content: space-between;

        > div {
            width: 48.5%;
        }

        .articleLink {
            width: 100%;
            display: block;
            color: var(--text-color);
            background-color: var(--background-color-1);
            box-sizing: border-box;
            border-radius: 20px;
            margin-bottom: 25px;
            position: relative;
            box-shadow: 3px 3px 3px rgba(0, 0, 0, 0.2);
            opacity: 0;
            transform: scale(0);
            word-break: break-word;

            > div {
                padding: 20px 30px;
            }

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
                max-height: 200px;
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

        .scroll-animation-show {
            opacity: 1;
            transform: scale(1);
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

    .articleRow {
        display: none;
    }

    @media screen and (max-width: 1225px) {
        .articleRow {
            display: block;
        }

        .waterfall {
            display: none;
        }
    }
}

@media screen and (max-width: 560px) {
    #articleList {
        margin-left: 0;

        #splitLine {
            display: none;
        }

        .dot {
            display: none;
        }

        .articleLink {
            > div {
                padding: 20px 15px !important;
            }
        }
    }
}
</style>

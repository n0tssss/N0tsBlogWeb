<!--
 * @Author: N0ts
 * @Date: 2023-01-06 11:45:48
 * @Description: home
 * @FilePath: /nuts-blog-web/pages/index.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div id="articleBody">
        <div id="articleList">
            <nuxt-link
                v-for="(article, index) in articleList.data?.rows"
                :key="index"
                :to="article.id + '.html'"
            >
                <div class="dot"></div>
                <p class="title">{{ article.title }}</p>
                <div class="img" v-if="article.imgs.length > 0">
                    <img :src="article.imgs[0]" :alt="article.imgs[0]" />
                </div>
            </nuxt-link>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import actileUtil from "@/utils/acticleUtil";
import * as acticleType from "@/services/acticle/type";

/**
 * 获取文章列表
 */
const articleList = await http.acticle.getList();

// 获取文章图片
articleList.data?.rows.forEach((item: acticleType.IActile) => {
    item.imgs = actileUtil.getContentImgs(item.content);
    item.content = actileUtil.getContentText(item.content, 50);
});
console.log("🚀 文章列表 | articleList", articleList);
</script>

<style scoped lang="less">
#articleBody {
    padding-left: 30px;
    box-sizing: border-box;
}

#articleList {
    > a {
        display: block;
        color: black;
        background-color: white;
        padding: 20px 30px;
        border-radius: 20px;
        margin-bottom: 50px;
        position: relative;

        .title {
            font-size: 1.4rem;
            font-weight: bold;
            padding-bottom: 10px;
            margin-bottom: 20px;
            border-bottom: 1px solid #dcdfe6;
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
    }

    .dot {
        position: absolute;
        top: 30px;
        left: 0;
        width: 10px;
        height: 10px;
        background-color: #f3f5f7;
        transform: translateX(-50%);
        border-radius: 50%;
        box-shadow: 0 0 0 5px var(--theme-color), 0 0 0 10px #f3f5f7;

        &::after {
            content: "";
            display: block;
            width: 20px;
            height: 13px;
            border-radius: 20px 0 0;
            border-left: 2px solid #d8dbe5;
            border-top: 2px solid #d8dbe5;
            position: absolute;
            left: -27px;
            top: 5px;
        }
    }
}
</style>

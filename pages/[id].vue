<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 文章
 * @FilePath: /nuts-blog-web/pages/[id].vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div id="contentBox" v-if="article">
        <div class="dot"></div>
        <div id="title">{{ article.title }}</div>
        <div id="content" v-html="article.content"></div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import Viewer from "viewerjs";
import "viewerjs/dist/viewer.css";

const route = useRoute();

useHead({
    // title: "文章页面",
    titleTemplate: "文章页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }]
});

/**
 * 获取文章内容
 */
const { data: article } = await http.acticle.get(route.params.id.toString());
console.log("🚀 文章内容 | article", article.value);

onMounted(() => {
    setTimeout(() => {
        const dom = document.getElementById("content");
        console.log(dom);
        if (dom) {
            new Viewer(dom);
        }
    }, 500);
});
</script>

<style scoped lang="less">
#contentBox {
    margin-left: 30px;
    color: var(--text-color);
    background-color: var(--background-color-1);
    padding: 20px 30px;
    border-radius: 20px;
    margin-bottom: 50px;
    position: relative;
    box-shadow: 3px 3px 3px rgba(0, 0, 0, 0.2);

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

    #title {
        font-size: 2rem;
        font-weight: bold;
        padding: 15px 10px 10px;
        border-bottom: 1px solid #dcdfe6;
    }
}

/* 内容页 */
#content {
    padding: 10px;
    white-space: pre-wrap;
    word-break: break-all;
}

/* #content :deep( 编辑器样式 */
#content :deep(a) {
    color: #4183c4;
    position: relative;
}

#content :deep(a)::after {
    content: "";
    display: block;
    width: 0;
    height: 2px;
    position: absolute;
    bottom: 0;
    left: 50%;
    background-color: #4183c4;
    transform: translateX(-50%);
    -webkit-transform: translateX(-50%);
    -moz-transform: translateX(-50%);
    -ms-transform: translateX(-50%);
    -o-transform: translateX(-50%);
}

#content :deep(a):hover::after {
    width: 100%;
}

#content :deep(img) {
    width: 100%;
    border-radius: 5px;
    -webkit-border-radius: 5px;
    -moz-border-radius: 5px;
    -ms-border-radius: 5px;
    -o-border-radius: 5px;
    margin: 10px 0;
    cursor: pointer;
}

#content :deep(img):hover {
    transform: scale(1.02);
    -webkit-transform: scale(1.02);
    -moz-transform: scale(1.02);
    -ms-transform: scale(1.02);
    -o-transform: scale(1.02);
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
        rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
}

#content :deep(h1),
#content :deep(h2),
#content :deep(h3),
#content :deep(h4),
#content :deep(h5),
#content :deep(h6) {
    position: relative;
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
    padding: 10px 0;
    font-weight: bold;
    line-height: 1.4;
    cursor: text;
}

#content :deep(h1):hover a.anchor,
#content :deep(h2):hover a.anchor,
#content :deep(h3):hover a.anchor,
#content :deep(h4):hover a.anchor,
#content :deep(h5):hover a.anchor,
#content :deep(h6):hover a.anchor {
    text-decoration: none;
}

#content :deep(h1) tt,
#content :deep(h1) code {
    font-size: inherit;
}

#content :deep(h2) tt,
#content :deep(h2) code {
    font-size: inherit;
}

#content :deep(h3) tt,
#content :deep(h3) code {
    font-size: inherit;
}

#content :deep(h4) tt,
#content :deep(h4) code {
    font-size: inherit;
}

#content :deep(h5) tt,
#content :deep(h5) code {
    font-size: inherit;
}

#content :deep(h6) tt,
#content :deep(h6) code {
    font-size: inherit;
}

#content :deep(h1) {
    font-size: 1.8rem;
    line-height: 1.2;
    border-bottom: 1px solid #eee;
}

#content :deep(h2) {
    font-size: 1.4em;
    line-height: 1.225;
    border-bottom: 1px solid #eee;
}

#content :deep(h3) {
    font-size: 1.2em;
    line-height: 1.43;
}

#content :deep(h4) {
    font-size: 1em;
}

#content :deep(h5) {
    font-size: 1em;
}

#content :deep(h6) {
    font-size: 1em;
    color: #777;
}

#content :deep(p),
#content :deep(blockquote),
#content :deep(ul),
#content :deep(ol),
#content :deep(dl),
#content :deep(table) {
    margin: 0.8em 0;
}

#content :deep(li > ol),
#content :deep(li > ul) {
    margin: 0 0;
}

#content :deep(hr) {
    height: 2px;
    padding: 0;
    margin: 16px 0;
    background-color: #e7e7e7;
    border: 0 none;
    overflow: hidden;
    box-sizing: content-box;
}

#content :deep(li) p.first {
    display: inline-block;
}

#content :deep(ul),
#content :deep(ol) {
    padding-left: 30px;
    list-style: disc;
}

#content :deep(ul):first-child,
#content :deep(ol):first-child {
    margin-top: 0;
}

#content :deep(ul):last-child,
#content :deep(ol):last-child {
    margin-bottom: 0;
}

#content :deep(blockquote) {
    border-left: 4px solid var(--theme-color);
    padding: 1px 15px;
    color: #777777;
}

#content :deep(blockquote) blockquote {
    padding-right: 0;
}

#content :deep(table) {
    padding: 0;
    word-break: initial;
    border-collapse: collapse;
}

#content :deep(table) thead tr {
    background-color: var(--table-thead-color);
}

#content :deep(table) tr th {
    font-weight: bold;
    border-left: 2px solid var(--table-border-color);
    border-right: 2px solid var(--table-border-color);
    text-align: left;
    margin: 0;
    padding: 6px 13px;
}

#content :deep(table) tbody tr {
    border-top: 2px solid var(--table-border-color);
    margin: 0;
    padding: 0;
}

#content :deep(table) tbody tr:nth-child(2n) {
    background-color: var(--bg-color5);
}

#content :deep(table) tbody tr:nth-child(2n + 1) {
    background-color: var(--bg-color5);
}

#content :deep(table) tr td {
    border-left: 2px solid var(--table-border-color);
    border-right: 2px solid var(--table-border-color);
    text-align: left;
    margin: 0;
    padding: 6px 13px;
}

#content :deep(table) tr th:first-child,
#content :deep(table) tr td:first-child {
    border-left-width: 0px;
}

#content :deep(table) tr th:last-child,
#content :deep(table) tr td:last-child {
    border-right-width: 0px;
}

#content :deep(code),
#content :deep(tt) {
    background-color: var(--bg-color5);
    border-radius: 3px;
    padding: 0;
    padding: 2px 4px 0px 4px;
    font-size: 0.9em;
}

#content :deep(code) {
    background-color: var(--bg-color5);
    padding: 0 2px 0 2px;
}

#content :deep(p) code {
    font-size: 0.9em;
    background-color: var(--bg-color5);
    padding: 0.3em;
    padding-top: 0.15em;
    padding-bottom: 0.15em;
    border: 2px solid #666;
    border-radius: 0.25rem;
}

#content :deep(pre) {
    background-color: var(--bg-color5);
    padding: 0 20px;
    box-sizing: border-box;
    white-space: normal;
}

#content :deep(kbd) {
    background: #222;
    color: #ddd;
    border-color: #444;
    box-shadow: 0 2px 0 #333;
    padding: 2px 8px;
    margin: 0 3px;
}
</style>

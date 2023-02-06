<!--
 * @Author: N0ts
 * @Date: 2023-01-09 16:49:19
 * @Description: 头部组件
 * @FilePath: /nuts-blog-web/components/headerCom.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div id="header">
        <div class="title">
            <h1>{{ blogTitle.title }}</h1>
            <p>{{ blogTitle.subTitle }}</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";

/**
 * 博客标题
 */
const blogTitle = ref({
    title: "",
    subTitle: ""
});
/**
 * 获取博客标题
 */
async function getBlogInfo() {
    const title = await http.configures.get("blog_title");
    const subTitle = await http.configures.get("blog_sub_title");
    blogTitle.value.title = title.data ? title.data.value : "";
    blogTitle.value.subTitle = subTitle.data ? subTitle.data.value : "";
}
getBlogInfo();
</script>

<style scoped lang="less">
#header {
    height: 100px;
    background: #ffffff;
    border-radius: 30px 30px 0 0;
}

.title {
    display: flex;
    align-items: flex-end;
    box-shadow: 0 3px 0 var(--theme-color), 0 5px 5px rgba(0, 0, 0, 0.3);
    border-radius: 30px;
    padding: 20px 50px;
    box-sizing: border-box;

    h1 {
        margin-right: 10px;
    }

    p {
        color: #999999;
    }
}
</style>

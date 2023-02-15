<!--
 * @Author: N0ts
 * @Date: 2023-01-09 16:58:19
 * @Description: 底部
 * @FilePath: /nuts-blog-web/components/footerCom.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div id="footer">
        <div>
            <a :href="blogInfo?.beianLink">{{ blogInfo?.beian }}</a>
            <p>
                <a href="/">{{ blogInfo?.blogTitle }}</a> © {{ year }}. All
                Rights Reserved.
            </p>
            <p class="time"></p>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import timeUtil from "@/utils/timeUtil";

/**
 * 获取博客信息
 */
const { data: blogInfo } = await http.configures.getBlogInfo();

// 获取当前年份
const year = new Date().getFullYear();

onMounted(() => {
    timeUtil.getTimeDifference(
        "2017-12-16",
        document.querySelector(".time"),
        "本小站已残喘了",
        "啦！"
    );
});
</script>

<style scoped lang="less">
#footer {
    color: var(--text-color);
    font-weight: 300;
    font-size: 0.9rem;
    text-align: center;

    a {
        color: var(--link-color);
    }

    > div {
        padding: 30px 0 50px;
    }
}
</style>

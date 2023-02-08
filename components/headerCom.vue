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
            <h1>{{ blogInfo.data?.blogTitle }}</h1>
            <p>{{ blogInfo.data?.blogSubTitle }}</p>
        </div>
        <div class="menus">
            <ul>
                <li v-for="menu in menus.data" :key="menu.id">
                    <p v-if="menu.url == ''">{{ menu.name }}</p>
                    <router-link v-else-if="menu.isLocalLink" :to="menu.url">{{
                        menu.name
                    }}</router-link>
                    <a v-else :href="menu.url" target="_blank">{{
                        menu.name
                    }}</a>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";

/**
 * 获取博客标题
 */
const blogInfo = await http.configures.getBlogInfo();
// console.log("🚀 博客信息 | blogInfo", blogInfo);

/**
 * 获取菜单列表
 */
const menus = await http.menus.getList("header");
menus.data?.forEach((menu) => {
    menu.isLocalLink = menu.url[0] == "/";
});
console.log("🚀 菜单列表 | menus", menus);
</script>

<style scoped lang="less">
#header {
    height: 100px;
    background: #ffffff;
    border-radius: 30px 30px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    box-shadow: 0 3px 0 var(--theme-color), 0 5px 5px rgba(0, 0, 0, 0.3);
    border-radius: 30px;
    padding: 0 50px;
}

.title {
    display: flex;
    align-items: flex-end;

    h1 {
        margin-right: 10px;
    }

    p {
        color: #999999;
    }
}

.menus {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    box-sizing: border-box;

    ul {
        display: flex;
        align-items: center;
        list-style: none;

        li {
            margin-left: 10px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            border-radius: 10px;
            border: 1px solid #dadada;
            padding: 5px 15px;
            box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;

            &:hover {
                color: var(--theme-color);
            }

            a,
            p {
                color: #999999;
                font-size: 0.9rem;
            }
        }
    }
}
</style>

<!--
 * @Author: N0ts
 * @Date: 2023-02-17 08:58:03
 * @Description: 侧边菜单
 * @FilePath: /nuts-blog-web/components/sideMenuCom.vue
 * @Mail：mail@n0ts.top
-->
<template>
    <div id="sideMenu">
        <div @click="themeUtil.switchTheme()">
            <p>切换主题</p>
            <setting-three
                v-if="
                    !themeUtil.themeCache.value ||
                    themeUtil.themeCache.value == 'light'
                "
                theme="outline"
                size="24"
            />
            <moon v-else theme="outline" size="24" />
        </div>
        <div @click="pageUtil.scrollToTop()">
            <p>返回顶部</p>
            <double-up theme="outline" size="24" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { Moon, SettingThree, DoubleUp } from "@icon-park/vue-next";
import themeUtil from "@/utils/themeUtil";
import pageUtil from "@/utils/pageUtil";
</script>

<style scoped lang="less">
#sideMenu {
    position: fixed;
    right: 5%;
    bottom: 30%;
    width: 50px;
    height: 0;
    font-size: 0.9rem;

    > div {
        background-color: var(--background-color-1);
        height: 50px;
        border-radius: 10px;
        margin-bottom: 10px;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        position: relative;
        box-shadow: rgba(0, 0, 0, 0.16) 0px 3px 6px,
            rgba(0, 0, 0, 0.23) 0px 3px 6px;
        color: var(--text-color);

        &:hover {
            transform: translateY(-5px);
            background-color: var(--theme-color);
            color: white;
            box-shadow: rgba(0, 0, 0, 0.1) 5px 3px 10px;
        }

        p {
            position: absolute;
            left: -180%;
            white-space: nowrap;
            background-color: var(--theme-color);
            padding: 5px 10px;
            border-radius: 5px;
            box-shadow: rgba(50, 50, 93, 0.25) 0px 13px 27px -5px,
                rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;
            opacity: 0;
            visibility: hidden;
            transform: translateX(10px);
        }

        &:hover p {
            opacity: 1;
            visibility: visible;
            transform: translateX(0);
            color: white;
        }
    }
}
</style>

<!--
 * @Author: N0ts
 * @Date: 2022-11-17 19:24:36
 * @Description: main
 * @FilePath: /nuts-blog-web/app.vue
 * @Mail：mail@n0ts.top
-->

<template>
    <div id="blank"></div>
    <div id="main" :class="{ mainShow: pageLoad }">
        <HeaderCom></HeaderCom>
        <div id="nuxtPage">
            <SideBarCom></SideBarCom>
            <NuxtPage />
        </div>
        <FooterCom></FooterCom>
    </div>
    <SideMenuCom />
</template>

<script setup lang="ts">
import http from "@/services/index";
import loading from "@/utils/loading";
import { ElLoading } from "element-plus";
import themeUtil from "@/utils/themeUtil";

const pageLoad = ref(false);

onMounted(() => {
    themeUtil.load();
    setTimeout(() => {
        pageLoad.value = true;
    }, 300);
});

let loadingElement: any = null;
watch(
    () => loading.value.state,
    () => {
        if (loading.value.state) {
            loadingElement = ElLoading.service({
                lock: true,
                body: true,
                text: "稍等哥们...",
                fullscreen: true
            });
        } else if (loadingElement) {
            loadingElement.close();
        }
    }
);

// 博客信息获取配置
const blogInfo = await http.configures.getBlogInfo();
useHead({
    title: `${blogInfo.value?.blogTitle} - ${blogInfo.value?.blogSubTitle}`,
    meta: [
        {
            name: "description",
            content: `${blogInfo.value?.description}`
        },
        {
            name: "keywords",
            content: `${blogInfo.value?.keywords}`
        }
    ],
    link() {
        return [
            {
                rel: "icon",
                type: "image/x-icon",
                href: `${blogInfo.value?.favicon}`
            }
        ];
    }
});
</script>

<style lang="less">
@import "element-plus/dist/index.css";

#blank {
    height: 5%;
}

#main {
    width: 1300px;
    min-height: 95%;
    border-radius: 30px;
    background: var(--background-color-1);
    margin: 0 auto;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
        rgba(0, 0, 0, 0.3) 0px 30px 60px -30px;
    opacity: 0;
    margin-bottom: 100px;
}

.mainShow {
    animation: mainShow 1s ease-in-out forwards;
}

@keyframes mainShow {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}

#nuxtPage {
    border-radius: 20px;
    padding: 20px;
    box-sizing: border-box;
    background-color: var(--background-color-2);
    margin: 25px 20px;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;

    > div {
        width: 100%;
    }

    > div:nth-child(1) {
        min-width: 300px;
        width: 300px;
    }
}

@media screen and (max-width: 1350px) {
    #main {
        width: 90%;
    }
}

@media screen and (max-width: 960px) {
    #blank {
        height: 3%;
    }

    #main {
        width: 100%;
    }

    #nuxtPage {
        flex-direction: column-reverse;
        padding: 10px;
        margin: 25px 5px;

        #sidebar {
            min-width: 100%;
            width: 100%;
            margin: 0 auto;
            padding: 30px 0;

            > div {
                margin-bottom: 30px;

                &:hover {
                    transform: scale(1) rotate(0) translateY(-5px);
                }
            }
        }
    }
}
</style>

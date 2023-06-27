<!--
 * @Author: N0ts
 * @Date: 2023-01-09 16:49:19
 * @Description: 头部组件
 * @FilePath: /nuts-blog-web/components/headerCom.vue
 * @Mail：mail@n0ts.top
-->

<template>
    <div id="header" :class="{ headerShow: headerShow }">
        <div class="title">
            <h1>
                <nuxt-link to="/">{{ blogInfo?.blogTitle }}</nuxt-link>
            </h1>
            <p>{{ blogInfo?.blogSubTitle }}</p>
        </div>
        <div class="menus">
            <!-- 一级菜单 -->
            <ul>
                <li
                    v-for="menu in menus"
                    :key="menu.id"
                    :class="
                        route.path == menu.url || menu.url == '' ? 'active' : ''
                    "
                >
                    <!-- 下拉按钮 -->
                    <p v-if="menu.url == ''">
                        {{ menu.name }}
                        <Down />
                    </p>
                    <!-- 内页按钮 -->
                    <nuxt-link
                        v-else-if="isLocalLink(menu.url)"
                        :to="menu.url"
                        >{{ menu.name }}</nuxt-link
                    >
                    <!-- 外链按钮 -->
                    <a v-else :href="menu.url" target="_blank">{{
                        menu.name
                    }}</a>

                    <!-- 二级菜单 -->
                    <ul class="children" v-if="menu.children.length > 0">
                        <li v-for="(item, index) in menu.children" :key="index">
                            <nuxt-link
                                v-if="isLocalLink(item.url)"
                                :to="item.url"
                                >{{ item.name }}
                            </nuxt-link>
                            <a v-else :href="item.url" target="_blank">{{
                                item.name
                            }}</a>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
        <div class="mobile-menus">
            <application-menu
                theme="outline"
                size="24"
                @click="mobileMenuShow = !mobileMenuShow"
            />
            <!-- 一级菜单 -->
            <ul :class="{ mobileMenuShow: mobileMenuShow }">
                <li
                    v-for="(menu, index1) in menus"
                    :key="index1"
                    :class="{
                        active: route.path == menu.url || menu.url == '',
                        hoverHide: menu.children.length > 0
                    }"
                >
                    <!-- 下拉按钮 -->
                    <p
                        v-if="menu.url == ''"
                        @click="
                            mobileChildrenMenuShow[index1] =
                                !mobileChildrenMenuShow[index1]
                        "
                    >
                        {{ menu.name }}
                        <Down />
                    </p>
                    <!-- 内页按钮 -->
                    <nuxt-link
                        v-else-if="isLocalLink(menu.url)"
                        :to="menu.url"
                        >{{ menu.name }}</nuxt-link
                    >
                    <!-- 外链按钮 -->
                    <a v-else :href="menu.url" target="_blank">{{
                        menu.name
                    }}</a>

                    <!-- 二级菜单 -->
                    <ul
                        class="children"
                        v-if="menu.children.length > 0"
                        :class="{
                            'children-show': mobileChildrenMenuShow[index1]
                        }"
                    >
                        <li v-for="(item, index) in menu.children" :key="index">
                            <nuxt-link
                                v-if="isLocalLink(item.url)"
                                :to="item.url"
                                >{{ item.name }}
                            </nuxt-link>
                            <a v-else :href="item.url" target="_blank">{{
                                item.name
                            }}</a>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import { Down, ApplicationMenu } from "@icon-park/vue-next";

const route = useRoute();

/**
 * 获取博客标题
 */
const blogInfo = await http.configures.getBlogInfo();
/**
 * 获取菜单列表
 */
const menus = await http.menus.getList("header");

/**
 * 是否为本地路由链接
 */
function isLocalLink(url: string) {
    return url[0] == "/";
}

onMounted(() => {
    listenScroll();
});

/**
 * 滚动条决定菜单是否隐藏
 */
const headerShow = ref(true);
function listenScroll() {
    let timeOut: NodeJS.Timeout | null = null;
    let scrollTop = 0;
    const dom = document.querySelector("#__nuxt");
    dom?.addEventListener("scroll", () => {
        if (timeOut) {
            clearTimeout(timeOut);
        }
        timeOut = setTimeout(() => {
            if (dom.scrollTop > scrollTop && dom.scrollTop > 200) {
                headerShow.value = false;
            } else {
                headerShow.value = true;
            }
            scrollTop = dom.scrollTop;
        }, 10);
    });
}

const mobileMenuShow = ref(false);
const mobileChildrenMenuShow = ref<Array<boolean>>([]);
</script>

<style scoped lang="less">
#header {
    height: 100px;
    background: var(--background-color-transparent);
    backdrop-filter: blur(10px);
    border-radius: 30px 30px 0 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    box-shadow: 0 3px 0 var(--theme-color), 0 5px 5px rgba(0, 0, 0, 0.3);
    border-radius: 30px;
    padding: 0 30px;
    position: sticky;
    top: 0;
    z-index: 2;
    transform: translateY(-100%);
}

.headerShow {
    transform: translateY(0) !important;
}

.title {
    display: flex;
    align-items: flex-end;
    color: var(--text-color);

    h1 {
        margin-right: 10px;

        a {
            color: var(--text-color);
        }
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

    > ul {
        display: flex;
        align-items: center;

        > li {
            margin-left: 10px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            border-radius: 10px;
            border: 1px solid var(--border-color);
            box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
            position: relative;

            &:hover {
                color: var(--theme-color);
                background-color: var(--theme-color);
                border: 1px solid var(--theme-color);
                box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px,
                    0 0 10px var(--theme-color);

                a,
                p {
                    color: #ffffff;
                }
            }

            a,
            p {
                color: var(--text-color);
                font-size: 0.9rem;
                display: flex;
                padding: 5px 10px;
            }

            .i-icon {
                display: flex;
                align-items: center;
                margin-left: 3px;
            }

            .children {
                position: absolute;
                background-color: #1e2b45;
                display: flex;
                flex-wrap: wrap;
                padding: 5px 0;
                top: 150%;
                border-radius: 10px;
                width: 150px;
                z-index: 1;
                opacity: 0;
                visibility: hidden;
                transform: translateY(10px);

                li {
                    white-space: nowrap;
                    border: none;
                    width: 100%;
                    border-bottom: 1px solid #354158;

                    &:hover {
                        opacity: 0.5;
                    }

                    &:last-child {
                        border-bottom: none;
                    }
                }

                &::after {
                    content: "";
                    display: block;
                    border: 10px solid transparent;
                    border-bottom: 10px solid #1e2b45;
                    position: absolute;
                    top: -19px;
                    left: 20px;
                }

                &::before {
                    content: "";
                    display: block;
                    position: absolute;
                    top: -10%;
                    left: 0;
                    width: 100%;
                    height: 10%;
                }
            }

            &:hover .children {
                visibility: visible;
                opacity: 1;
                transform: translateY(0);
            }
        }

        .active {
            background-color: var(--theme-color);
            border: 1px solid var(--theme-color);

            a,
            p {
                color: #ffffff;
            }
        }
    }
}

.mobile-menus {
    display: none;
}

@media screen and (max-width: 1000px) {
    .menus {
        display: none;
    }

    .mobile-menus {
        position: relative;
        display: block;

        > .i-icon {
            padding: 10px;
            cursor: pointer;
            border-radius: 10px;
            color: var(--text-color);

            &:hover {
                background-color: var(--theme-color);
                color: white;
            }
        }

        .i-icon {
            display: flex;
            justify-content: center;
            align-items: center;
        }

        > ul {
            position: absolute;
            right: 0;
            top: 100%;
            white-space: nowrap;
            background-color: var(--background-color-1);
            box-shadow: rgba(0, 0, 0, 0.3) 0px 19px 38px,
                rgba(0, 0, 0, 0.22) 0px 15px 12px;
            border-radius: 10px;
            padding: 5px 0;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px);

            > li {
                cursor: pointer;
                border-radius: 5px;

                &:last-child {
                    border-bottom: none;
                }

                a,
                p {
                    padding: 10px 50px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-color);
                }

                .children {
                    background-color: var(--background-color-2);
                    border-radius: 10px;
                    width: 90%;
                    margin: 0 auto;
                    height: 0;
                    visibility: hidden;
                    opacity: 0;

                    > li {
                        &:hover {
                            opacity: 0.5;
                        }
                    }
                }

                .children-show {
                    height: auto;
                    visibility: visible;
                    opacity: 1;
                }

                &:hover {
                    background-color: var(--theme-color);
                    transform: translateY(-5px);

                    a,
                    p {
                        color: white;
                    }
                }
            }

            .hoverHide {
                background-color: transparent !important;
                transform: translateY(0) !important;

                a,
                p {
                    color: var(--text-color) !important;
                }
            }
        }

        .mobileMenuShow {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
    }
}

@media screen and (max-width: 560px) {
    .title {
        flex-direction: column;
        align-items: flex-start;

        h1 {
            font-size: 1.5rem;
        }
    }
}
</style>

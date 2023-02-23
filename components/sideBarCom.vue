<template>
    <div id="sidebar">
        <div class="tools">
            <div class="content">
                <div class="search">
                    <search theme="outline" size="20" />
                    <input
                        type="text"
                        placeholder="搜点什么.."
                        v-model="searchText"
                        @keyup.enter="searchGo()"
                    />
                </div>
            </div>
        </div>
        <!-- 个人简介 -->
        <div id="me">
            <img :src="blogInfo?.adminHead" :alt="blogInfo?.adminName" />
            <div class="adminDescription">
                <p class="adminName">{{ blogInfo?.adminName }}</p>
                <p>{{ blogInfo?.adminDescription }}</p>
            </div>
        </div>
        <div class="tools">
            <p class="title">我的猪</p>
            <div class="content">
                <div id="lovexhj">
                    <div class="lovexhjImg">
                        <img
                            :src="
                                'https://q1.qlogo.cn/g?b=qq&nk=' +
                                blogInfo?.adminQQ +
                                '&s=640'
                            "
                            alt="adminQQ"
                        />
                        <img src="@/assets/images/cat.gif" alt="cat.gif" />
                        <img
                            :src="
                                'https://q1.qlogo.cn/g?b=qq&nk=' +
                                blogInfo?.adminLoveQQ +
                                '&s=640'
                            "
                            alt="adminLoveQQ"
                        />
                    </div>
                    <p class="lovexhjTime"></p>
                </div>
            </div>
        </div>
        <!-- 侧边分割线 -->
        <div id="splitLine"></div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import timeUtil from "@/utils/timeUtil";
import { Search } from "@icon-park/vue-next";

const router = useRouter();

/**
 * 获取博客信息
 */
const { data: blogInfo } = await http.configures.getBlogInfo();

onMounted(() => {
    timeUtil.getTimeDifference(
        "2018-11-19",
        document.querySelector(".lovexhjTime"),
        "我们一起走过了",
        "啦！",
        true
    );
});

// 搜索内容
const searchText = ref("");

function searchGo() {
    router.push(`/search?s=${searchText.value}`);
}
</script>

<style scoped lang="less">
#sidebar {
    position: relative;

    > div:not(:last-child) {
        width: 90%;
        border-radius: 20px;
        overflow: hidden;
        margin-bottom: 20px;
        background-color: var(--background-color-1);
        box-shadow: 3px 3px 3px rgba(0, 0, 0, 0.2);

        &:hover {
            transform: scale(1.05) rotate(-1deg);
            box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
        }
    }
}

#me {
    position: relative;

    img {
        display: block;
        width: 100%;
        height: 300px;
        object-fit: cover;

        &:hover {
            transform: scale(1.05);
        }
    }

    .adminDescription {
        background-color: var(--theme-color);
        color: white;
        padding: 20px 30px;
        font-weight: 300;
        position: relative;
    }

    .adminName {
        position: absolute;
        top: -20px;
        left: 50%;
        transform: translateX(-50%);
        font-weight: bold;
        padding: 5px 0;
        width: 80%;
        text-align: center;
        border-radius: 50px;
        background-color: #1e2b45;
    }
}

.tools {
    color: var(--text-color);

    .title {
        padding: 15px 20px;
        font-weight: bold;
    }

    .content {
        padding: 0 25px 20px;

        .search {
            display: flex;
            align-items: center;
            margin-top: 20px;

            input {
                width: 100%;
                border: none;
                background-color: var(--background-color-1);
                color: var(--text-color);

                &:focus {
                    outline: none;
                }
            }

            .i-icon {
                display: flex;
                align-items: center;
                margin-right: 5px;
            }
        }
    }
}

#lovexhj {
    .lovexhjImg {
        display: flex;
        justify-content: space-evenly;
        align-items: center;

        img {
            width: 60px;
            height: 60px;
            border-radius: 50%;
        }
    }

    .lovexhjTime {
        margin-top: 5px;
        font-size: 12px;
        color: #999999;
        text-align: center;
    }
}

#splitLine {
    position: absolute;
    top: 0;
    right: 0;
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
</style>

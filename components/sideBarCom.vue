<template>
    <div id="sidebar">
        <!-- 个人简介 -->
        <div id="me">
            <img
                :src="blogInfo.data?.adminHead"
                :alt="blogInfo.data?.adminName"
            />
            <div class="adminDescription">
                <p class="adminName">{{ blogInfo.data?.adminName }}</p>
                <p>{{ blogInfo.data?.adminDescription }}</p>
            </div>
        </div>
        <div class="tools">
            <p class="title">我的猪</p>
            <div class="content">
                <div id="lovexhj">
                    <div>
                        <img
                            :src="
                                'https://q1.qlogo.cn/g?b=qq&nk=' +
                                blogInfo.data?.adminQQ +
                                '&s=640'
                            "
                            alt="adminQQ"
                        />
                        <img src="@/assets/images/cat.gif" alt="cat.gif" />
                        <img
                            :src="
                                'https://q1.qlogo.cn/g?b=qq&nk=' +
                                blogInfo.data?.adminLoveQQ +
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

/**
 * 获取博客信息
 */
const blogInfo = await http.configures.getBlogInfo();
console.log("🚀 博客信息 | blogInfo", blogInfo);

/**
 * 获取恋爱时间差
 */
function getTimeDifference() {
    const timeDom = document.querySelector(".lovexhjTime");
    if (!timeDom) return;

    setInterval(() => {
        const now = new Date();
        const lovexhj = new Date("2018-11-19");
        const time = now.getTime() - lovexhj.getTime();
        const year = Math.floor(time / (1000 * 60 * 60 * 24 * 365));
        const day = Math.floor(
            (time % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24)
        );
        const hour = Math.floor(
            (time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minute = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
        const second = Math.floor((time % (1000 * 60)) / 1000);
        timeDom.innerHTML = `我们在一起了<br />${year}年${day}天${hour}小时${minute}分钟${second}秒`;
    }, 1000);
}

onMounted(() => {
    getTimeDifference();
});
</script>

<style scoped lang="less">
#sidebar {
    position: relative;

    > div {
        width: 90%;
        border-radius: 20px;
        overflow: hidden;
        margin-bottom: 20px;
        background-color: #fff;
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
    .title {
        padding: 15px 20px;
        font-weight: bold;
    }

    .content {
        padding: 0 25px 20px;
    }
}

#lovexhj {
    > div {
        display: flex;
        justify-content: space-between;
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
        #f3f5f7,
        #d8dbe5 10% 90%,
        #f3f5f7
    );
    box-shadow: none !important;
}
</style>

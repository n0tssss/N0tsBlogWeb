<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 文章
 * @FilePath: /nuts-blog-web/pages/[id].vue
 * @Mail：mail@n0ts.top
-->
<template>
    <div id="articleInfo">
        <!-- 侧边分割线 -->
        <div id="splitLine"></div>
        <div id="contentBox" v-if="article">
            <div class="dot"></div>
            <div id="title">{{ article.title }}</div>
            <div id="content" v-html="article.content"></div>
            <div id="links">
                <a
                    :href="item.url"
                    :target="item.target"
                    v-for="(item, index) in links"
                    :key="index"
                >
                    <div>
                        <img
                            :src="item.image"
                            :alt="item.name"
                            @error="imgError"
                        />
                        <div class="content">
                            <div class="name">{{ item.name }}</div>
                            <div class="desc">{{ item.description }}</div>
                        </div>
                    </div>
                </a>
            </div>
            <div id="comments" v-if="comments">
                <div class="totals">
                    <Comment size="18" />
                    评论
                    <span class="num">{{ comments.totalSize }}</span>
                </div>
                <div class="reply">
                    <div>
                        <div :class="{ error: replyRule.content.trigger }">
                            <p>
                                <span v-if="replyData.commentId == 0">内容</span
                                ><span v-else
                                    >回复 @{{
                                        replyData.replyData.nickName
                                    }}</span
                                >
                                <span class="red"> *</span>
                                <span
                                    v-if="replyRule.content.trigger"
                                    class="red"
                                    >{{ replyRule.content.tip }}</span
                                >
                            </p>
                            <textarea
                                rows="4"
                                placeholder="吐槽一下？"
                                v-model="replyData.content"
                            ></textarea>
                        </div>
                    </div>
                    <div>
                        <div :class="{ error: replyRule.nickName.trigger }">
                            <p>
                                <span>昵称</span><span class="red"> *</span>
                                <span
                                    v-if="replyRule.nickName.trigger"
                                    class="red"
                                    >{{ replyRule.nickName.tip }}</span
                                >
                            </p>
                            <input
                                type="text"
                                placeholder="尊姓大名？"
                                v-model="replyData.nickName"
                            />
                        </div>
                        <div :class="{ error: replyRule.email.trigger }">
                            <p>
                                <span>邮箱</span><span class="red"> *</span>
                                <span
                                    v-if="replyRule.email.trigger"
                                    class="red"
                                    >{{ replyRule.email.tip }}</span
                                >
                            </p>
                            <input
                                type="text"
                                placeholder="方便回复您的信息"
                                v-model="replyData.email"
                            />
                        </div>
                    </div>
                    <div>
                        <div>
                            <p>网站</p>
                            <input
                                type="text"
                                placeholder="例：https://blog.n0ts.top"
                                v-model="replyData.url"
                            />
                        </div>
                    </div>
                    <div>
                        <div class="submit" @click="sendComment">
                            <span v-if="replyData.commentId == 0">发送</span
                            ><span v-else
                                >回复 @{{ replyData.replyData.nickName }}</span
                            >
                        </div>
                        <div
                            class="submit closeReply"
                            @click="cancelReply"
                            v-if="replyData.commentId != 0"
                        >
                            取消回复
                        </div>
                    </div>
                </div>
                <div class="list">
                    <div v-for="(item, index) in comments.rows" :key="index">
                        <div>
                            <div class="avatar">
                                <img
                                    :src="
                                        item.headImage
                                            ? item.headImage
                                            : gravatar(item.email)
                                    "
                                    :alt="item.nickName"
                                    @error="imgError"
                                />
                            </div>
                            <div class="info">
                                <div>
                                    <span class="nickname">{{
                                        item.nickName
                                    }}</span>
                                    <span class="time" v-date>
                                        {{ item.createTime }}
                                    </span>
                                </div>
                                <div class="content">
                                    {{ item.content }}
                                    <div
                                        class="replyBtn"
                                        @click="selectReply(item)"
                                    >
                                        回复
                                        <p>@{{ item.nickName }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="children"
                            v-for="(item2, index2) in item.children"
                            :key="index2"
                        >
                            <div class="avatar">
                                <img
                                    :src="
                                        item2.headImage
                                            ? item2.headImage
                                            : gravatar(item2.email)
                                    "
                                    :alt="item2.nickName"
                                    @error="imgError(item.nickName)"
                                />
                            </div>
                            <div class="info">
                                <div>
                                    <span class="nickname">{{
                                        item2.nickName
                                    }}</span>
                                    <span class="time" v-date>
                                        {{ item2.createTime }}
                                    </span>
                                </div>
                                <div class="content">
                                    <span
                                        class="parent"
                                        v-if="
                                            item2.parentName != item2.nickName
                                        "
                                    >
                                        <span>@{{ item2.parentName }}</span
                                        >：</span
                                    >{{ item2.content }}
                                    <div
                                        class="replyBtn"
                                        @click="selectReply(item2)"
                                    >
                                        回复
                                        <p>@{{ item2.nickName }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <el-pagination
                    v-if="comments"
                    background
                    layout="prev, pager, next, total"
                    :page-count="comments.totalPage"
                    :total="comments.totalSize"
                    v-model:current-page="commentSearch.pageIndex"
                    size="small"
                    @current-change="getCommentAndScollTo"
                />
            </div>
        </div>
        <div v-else id="notFound">
            <div class="dot"></div>
            <div id="title">404 Not Found</div>
            <div id="content">
                <p>页面已跑路~</p>
                <nuxt-link to="/">返回首页</nuxt-link>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import Viewer from "viewerjs";
import "viewerjs/dist/viewer.css";
import hljs from "highlight.js";
import * as commentType from "@/services/comments/type";
import { Comment } from "@icon-park/vue-next";
import md5 from "md5";
import pageUtil from "@/utils/pageUtil";
import { ElNotification } from "element-plus";
import * as commentTypes from "@/services/comments/type";
import * as linksTypes from "@/services/links/type";

const route = useRoute();
const router = useRouter();

/**
 * 获取文章内容
 */
const article = await http.acticle.get(route.params.id.toString());
console.log("🚀 文章内容 | article", article);

if (article.value) {
    const introduction =
        article.value.introduction.replaceAll("\n", "").substring(0, 100) +
        "...";
    useHead({
        titleTemplate: `${
            article.value ? article.value.title : "页面跑路了"
        } | %s`,
        meta: [
            { name: "description", content: introduction },
            {
                name: "keywords",
                content: article.value.articleTags
                    .map((item) => item.name)
                    .join(",")
            }
        ],
        link: [
            {
                rel: "stylesheet",
                href: "https://cdn.bootcdn.net/ajax/libs/firacode/6.2.0/fira_code.min.css"
            }
        ]
    });
}

onMounted(async () => {
    if (!article) {
        return router.push("/404");
    }
    scrollToTop();
    viewerInit();
    hljsInit();
    setTimeout(() => {
        getComment();
    }, 0);

    if (route.path == "/friend") {
        await nextTick();
        getFriendList();
    }
});

/**
 * 滚动到顶部
 */
function scrollToTop() {
    document.querySelector("#__nuxt")?.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/**
 * 图片预览
 */
function viewerInit() {
    setTimeout(() => {
        const dom = document.getElementById("content");
        if (!dom) {
            return viewerInit();
        }
        new Viewer(dom);
    }, 500);
}

/**
 * 代码高亮
 */
function hljsInit() {
    document.querySelectorAll("pre code").forEach((el: any) => {
        hljs.highlightElement(el);
    });
    addCodeNum();
}

/**
 * 添加代码行号
 */
function addCodeNum() {
    let e = document.querySelectorAll("pre code");
    for (let i = 0; i < e.length; i++) {
        // 给每一行代码添加 li 包裹，形成整体 ul > li
        e[i].innerHTML =
            "<ol><li>" +
            e[i].innerHTML.replace(/\n/g, "\n</li><li>") +
            "\n</li></ol>";
        // 删除最后的空行
        // let l = e[i].querySelectorAll("ol li");
        // l[l.length - 1].remove();
    }
}

/**
 * 获取评论数据
 */
const commentSearch = reactive<commentType.IGetComments>({
    articleId: 0,
    pageSize: 10
});
const comments = ref();
async function getComment() {
    commentSearch.articleId = Number(article.value?.id);
    const { value: data } = await http.comments.get(
        JSON.parse(JSON.stringify(commentSearch))
    );
    comments.value = data;
    console.log("🚀 评论数据 | comments:", comments.value);
}

/**
 * 评论翻页滚动
 */
async function getCommentAndScollTo() {
    await getComment();
    pageUtil.scrollToDom(document.querySelector("#comments"), 150);
}

/**
 * 没有头像处理
 */
function imgError(e: Event) {
    const img = e.target as HTMLElement;
    img.setAttribute(
        "src",
        `https://ui-avatars.com/api/?font-size=0.33&background=74B3EC&color=fff&name=${img
            .getAttribute("alt")
            ?.replaceAll(" ", "+")}`
    );
}

/**
 * Gravatar 头像
 */
function gravatar(mail: string) {
    // return `https://sdn.geekzu.org/avatar/${md5(mail)}?d=robohash`;
    return `https://cravatar.cn/avatar/${md5(mail)}?d=robohash&s=500`;
}

// 评论数据
const replyData = reactive({
    articleId: article.value?.id,
    commentId: 0,
    replyData: {} as commentTypes.IComment,
    content: "",
    email: "",
    nickName: "",
    password: "",
    url: ""
});
// 评论验证规则
const replyRule = reactive({
    content: {
        tip: "请填写评论内容",
        trigger: false
    },
    email: {
        tip: "请填写邮箱",
        trigger: false
    },
    nickName: {
        tip: "请填写昵称",
        trigger: false
    }
});

/**
 * 发送评论
 */
async function sendComment() {
    reloadCommentRules();
    await nextTick();
    replyRule.content.trigger = !Boolean(replyData.content);
    replyRule.email.trigger = !Boolean(replyData.email);
    replyRule.nickName.trigger = !Boolean(replyData.nickName);
    if (!replyData.content || !replyData.email || !replyData.nickName)
        return ElNotification.warning("好好检查再发评论哦");

    await http.comments.send(JSON.parse(JSON.stringify(replyData)));
    reloadComment();
    await getCommentAndScollTo();
    ElNotification.success("评论成功");
}

/**
 * 清空验证
 */
function reloadCommentRules() {
    replyRule.content.trigger = false;
    replyRule.email.trigger = false;
    replyRule.nickName.trigger = false;
}

/**
 * 评论清空
 */
function reloadComment() {
    replyData.content = "";
    replyData.email = "";
    replyData.nickName = "";
    replyData.url = "";
    replyData.commentId = 0;
    replyData.replyData = {} as commentTypes.IComment;
}

/**
 * 选择回复评论
 */
function selectReply(comment: commentTypes.IComment) {
    replyData.commentId = comment.id;
    replyData.replyData = comment;
    pageUtil.scrollToDom(document.querySelector("#comments"), 150);
}

/**
 * 取消回复
 */
function cancelReply() {
    replyData.commentId = 0;
    replyData.replyData = {} as commentTypes.IComment;
}

/**
 * 获取友链
 */
const links = ref<Array<linksTypes.ILinks>>();
async function getFriendList() {
    const { value: data } = await http.links.getList();
    links.value = data;
    console.log("🚀 友链列表 | links.value:", links.value);
}
</script>

<style lang="less">
#articleInfo {
    position: relative;
}

#splitLine {
    position: absolute;
    top: 0;
    left: -2px;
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

#contentBox,
#notFound {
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
}

#content code,
#content kbd,
#content code * {
    font-family: "Fira Code" !important;
}

.viewer-backdrop {
    backdrop-filter: blur(5px);
}
</style>

<style scoped lang="less">
#contentBox,
#notFound {
    #title {
        font-size: 2rem;
        font-weight: bold;
        padding: 15px 10px 10px;
        border-bottom: 1px solid #dcdfe6;
    }
}

/* 内容页 */
#content {
    color: var(--text-color1);
    word-break: break-all;
}

/* #content :deep(编辑器样式 */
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
    bottom: 0px;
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
    border-radius: 5px;
    -webkit-border-radius: 5px;
    -moz-border-radius: 5px;
    -ms-border-radius: 5px;
    -o-border-radius: 5px;
    margin: 10px 0;
    cursor: pointer;
    max-width: 100% !important;
    max-height: 400px;
    object-fit: cover;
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
    font-size: 2.25em;
    line-height: 1.2;
    border-bottom: 1px solid #bebebe;
}

#content :deep(h2) {
    font-size: 1.75em;
    line-height: 1.225;
    border-bottom: 1px solid #bebebe;
}

#content :deep(h3) {
    font-size: 1.5em;
    line-height: 1.43;
}

#content :deep(h4) {
    font-size: 1.25em;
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

#content :deep(li) > ol,
#content :deep(li) > ul {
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
    list-style-type: disc;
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
    border-left: 4px solid var(--active-color);
    padding: 10px 15px;
    color: #777777;
}

#content :deep(blockquote) p {
    margin: 0;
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
    white-space: pre-wrap;
}

#content :deep(p) code {
    font-size: 0.9em;
    background-color: var(--bg-color5);
    padding: 0.3em;
    padding-top: 0.15em;
    padding-bottom: 0.15em;
    border-radius: 0.25rem;
}

#content :deep(pre) {
    background-color: var(--bg-color5);
    padding: 10px 20px;
    box-sizing: border-box;
    word-break: break-all;
}

#content :deep(kbd) {
    background: var(--bg-color5);
    color: var(--text-color1);
    box-shadow: 0 3px 0 var(--scrollbar-track-color);
    padding: 2px 8px;
    margin: 0 3px;
}

#content :deep(ul),
#content :deep(ol) {
    list-style: revert;
    padding-left: 30px;
}

#content :deep(.hljs) ol li {
    &:hover {
        background-color: var(--bg-color);
    }

    &::marker {
        color: gray;
    }
}

#content :deep(strong) {
    display: block;
}

#links {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    > a {
        display: block;
        width: 48%;
        color: var(--text-color);
        margin-bottom: 20px;
        padding: 20px 15px;
        box-sizing: border-box;
        position: relative;
        z-index: 1;

        &::after {
            content: "";
            display: block;
            position: absolute;
            left: 0;
            top: 0;
            width: 0;
            height: 100%;
            background-color: var(--bg-color);
            z-index: -1;
        }

        &:hover {
            transform: translateY(-5px);

            img {
                transform: rotate(360deg);
            }

            &::after {
                width: 100%;
            }
        }

        > div {
            width: 100%;
            display: flex;

            img {
                width: 60px;
                min-width: 60px;
                height: 60px;
                border-radius: 50%;
            }

            .content {
                margin-left: 10px;
                font-size: 0.9rem;

                .desc {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    font-weight: 300;
                }
            }
        }
    }
}

#comments {
    margin: 100px 0 30px;

    .totals {
        padding: 10px 15px 8px;
        border-radius: 10px;
        background-color: var(--background-color-2);
        display: inline-block;
        font-weight: bold;
        font-size: 0.9rem;
        margin-bottom: 30px;

        .num {
            background-color: var(--background-color-1);
            border-radius: 3px;
            padding: 0 5px;
            margin: 0 3px;
        }

        .i-icon {
            float: left;
            padding: 2px 5px 0 0;
        }
    }

    .reply {
        width: 100%;
        padding: 10px;
        box-sizing: border-box;
        border-radius: 10px;
        margin-bottom: 30px;

        > div {
            width: 100%;
            display: flex;
            justify-content: flex-start;
            margin-bottom: 15px;

            > div {
                width: 100%;
                margin-left: 20px;

                > p {
                    .red {
                        color: red;
                    }
                }

                &:first-of-type {
                    margin-left: 0;
                }
            }

            textarea,
            input {
                width: 100%;
                outline: none;
                border: none;
                background-color: var(--background-color-2);
                color: var(--text-color1);
                padding: 10px 15px;
                box-sizing: border-box;
                border-radius: 5px;
                border: 1px solid var(--background-color-2);

                &:focus {
                    box-shadow: rgba(60, 64, 67, 0.3) 0px 1px 2px 0px inset,
                        rgba(60, 64, 67, 0.15) 0px 1px 3px 1px inset;
                }
            }

            .error {
                animation: error 0.5s linear forwards;

                textarea,
                input {
                    border: 1px solid red;
                }

                > p {
                    > span:last-of-type {
                        float: right;
                        transform: scale(0.9);
                    }
                }

                @keyframes error {
                    0% {
                        transform: translateX(0);
                    }
                    20% {
                        transform: translateX(10px);
                    }
                    40% {
                        transform: translateX(-10px);
                    }
                    60% {
                        transform: translateX(10px);
                    }
                    80% {
                        transform: translateX(-10px);
                    }
                    100% {
                        transform: translateX(0);
                    }
                }
            }

            .submit {
                background-color: var(--theme-color);
                color: white;
                padding: 5px 20px;
                display: inline-block;
                width: auto;
                border-radius: 5px;
                cursor: pointer;
                user-select: none;
                font-size: 0.9rem;

                &:hover {
                    opacity: 0.8;
                }
            }

            .closeReply {
                background-color: #909399;
            }
        }
    }

    .list {
        padding-left: 10px;

        > div > div {
            display: flex;
        }

        > div {
            padding-bottom: 25px;
            margin-bottom: 25px;
            position: relative;

            &::after {
                content: "";
                display: block;
                width: 100%;
                height: 1px;
                background-image: linear-gradient(
                    to left,
                    var(--background-color-1),
                    var(--background-color-2) 20% 80%,
                    var(--background-color-1)
                );
                position: absolute;
                left: 50%;
                bottom: 0;
                transform: translateX(-50%);
            }
        }

        > div:last-of-type {
            &::after {
                display: none;
            }
        }

        .children {
            position: relative;
            margin-left: 50px;
            margin-top: 30px;
        }

        .avatar {
            min-width: 40px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            margin-right: 10px;

            img {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                object-fit: cover;
            }
        }

        .info {
            font-size: 13px;

            .nickname {
                font-weight: bold;
                margin-right: 5px;
            }

            .parent {
                margin-right: 5px;
            }

            .time {
                color: #999;
            }

            .content {
                margin-top: 3px;
                font-size: 14px;
                line-height: 1.5;
                white-space: pre-wrap;
                word-break: break-all;
                position: relative;

                .parent {
                    span {
                        color: #008ac5;
                        cursor: pointer;

                        &:hover {
                            opacity: 0.8;
                        }
                    }
                }
            }
        }

        .replyBtn {
            display: block;
            position: absolute;
            bottom: -20px;
            left: -3px;
            cursor: pointer;
            color: #999;
            font-size: 12px;

            p {
                color: #008ac5;
                white-space: nowrap;
                position: absolute;
                bottom: -100%;
                left: 50%;
                transform: translateX(-50%) translateY(10px);
                opacity: 0;
                visibility: hidden;
            }

            &:hover {
                opacity: 0.8;

                p {
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                    visibility: visible;
                }
            }
        }
    }
}

@media screen and (max-width: 700px) {
    #links {
        > a {
            width: 100%;
        }
    }
}

@media screen and (max-width: 560px) {
    .dot,
    #splitLine {
        display: none;
    }

    #contentBox {
        margin-left: 0;
        padding: 20px 10px;
    }
}
</style>

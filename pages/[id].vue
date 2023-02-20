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
        <!-- <div id="content" v-html="article.content"></div> -->
        <div id="content">
            <div>
                <h1 id="n0ts-笔记小站">N0ts 笔记小站</h1>
                <h2 id="简介">简介</h2>
                <p>
                    现在您看到的是
                    <code>README.md</code>
                    文件的内容，我把它当做了此网页的入口，在左侧是看不见它的！
                </p>
                <p>
                    <img
                        src="https://z3.ax1x.com/2021/10/13/5MncWV.gif"
                        alt=""
                    />
                </p>
                <p>此程序还在开发中，敬请期待！</p>
                <p>
                    项目地址：<a
                        target="_blank"
                        href="https://gitee.com/n0ts/eazy-gitee-note"
                        >EazyGiteeNote:
                        做一个简约实用，基于Gitee的学习笔记吧！</a
                    >
                </p>
                <h2 id="效果预览">效果预览</h2>
                <h3 id="标题预览">标题预览</h3>
                <h1 id="一级标题">一级标题</h1>
                <h2 id="二级标题">二级标题</h2>
                <h3 id="三级标题">三级标题</h3>
                <h4 id="四级标题">四级标题</h4>
                <h5 id="五级标题">五级标题</h5>
                <h6 id="六级标题">六级标题</h6>
                <h3 id="字体">字体</h3>
                <p>
                    <em>斜体文本</em>
                    <strong>粗体文本</strong>
                    <em><strong>粗斜体文本</strong></em>
                </p>
                <h3 id="分割线">分割线</h3>
                <hr />
                <h3 id="删除线">删除线</h3>
                <p><del>这里是删除线</del></p>
                <h3 id="下划线">下划线</h3>
                <p><u>这里是下划线</u></p>
                <h3 id="列表">列表</h3>
                <ul>
                    <li>第一项</li>
                    <li>第二项</li>
                    <li>第三项</li>
                </ul>
                <ol>
                    <li><p>第一项</p></li>
                    <li><p>第二项</p></li>
                    <li><p>第三项</p></li>
                    <li>
                        <p>第一项：</p>
                        <ul>
                            <li>第一项嵌套的第一个元素</li>
                            <li>第一项嵌套的第二个元素</li>
                        </ul>
                    </li>
                    <li>
                        <p>第二项：</p>
                        <ul>
                            <li>第二项嵌套的第一个元素</li>
                            <li>第二项嵌套的第二个元素</li>
                        </ul>
                    </li>
                </ol>
                <ol>
                    <li>1</li>
                    <li>
                        2
                        <ol>
                            <li>1-1</li>
                            <li>
                                1-2
                                <ol>
                                    <li>2-1</li>
                                    <li>2-2</li>
                                </ol>
                            </li>
                            <li>1-3</li>
                            <li>1-4</li>
                        </ol>
                    </li>
                    <li>3</li>
                    <li>4</li>
                </ol>
                <h3 id="区块">区块</h3>
                <blockquote>
                    <p>啦啦啦 啦啦啦啦啦啦 啦啦啦啦啦啦啦啦啦</p>
                </blockquote>
                <blockquote>
                    <p>最外层</p>
                    <blockquote>
                        <p>第一层嵌套</p>
                        <blockquote>
                            <p>第二层嵌套</p>
                        </blockquote>
                    </blockquote>
                </blockquote>
                <blockquote>
                    <p>区块中使用列表</p>
                    <ol>
                        <li>第一项</li>
                        <li>第二项</li>
                    </ol>
                    <ul>
                        <li>第一项</li>
                        <li>第二项</li>
                        <li>第三项</li>
                    </ul>
                </blockquote>
                <ul>
                    <li>
                        第一项
                        <blockquote>
                            <p>啦啦啦 啦啦啦</p>
                        </blockquote>
                    </li>
                    <li>第二项</li>
                </ul>
                <h3 id="代码">代码</h3>
                <pre><code class="language-js"><ul><li><span class="hljs-keyword">const</span> <span class="hljs-keyword">data</span> = reactive({
</li><li>    Trees: <span class="hljs-literal">null</span>, <span class="hljs-comment">// 仓库下的所有文件</span>
</li><li>    content: <span class="hljs-literal">null</span>, <span class="hljs-comment">// 当前内容</span>
</li><li>    contentSelectIndex: -<span class="hljs-number">1</span>, <span class="hljs-comment">// 当前选择的文件</span>
</li><li>    treeMenu: <span class="hljs-string">"文件"</span>, <span class="hljs-comment">// 菜单默认选择</span>
</li><li>    loadContent: <span class="hljs-literal">false</span>, <span class="hljs-comment">// 笔记加载遮罩</span>
</li><li>    menuData: <span class="hljs-literal">null</span>, <span class="hljs-comment">// 文章目录数据</span>
</li><li>    menuSelectIndex: <span class="hljs-number">0</span>, <span class="hljs-comment">// 当前目录选择索引</span>
</li><li>    menuShow: <span class="hljs-literal">true</span>, <span class="hljs-comment">// 菜单是否展开</span>
</li><li>    timeOut: <span class="hljs-literal">null</span>, <span class="hljs-comment">// 计算屏幕长度，防抖</span>
</li><li>});
</li></ul></code></pre>
                <h3 id="链接">链接</h3>
                <p>这里是一个<a target="_blank" href="#">链接</a></p>
                <h3 id="图片">图片</h3>
                <p>
                    <img
                        src="https://z3.ax1x.com/2021/09/29/44MrDI.png"
                        alt=""
                    />
                </p>
                <h3 id="表格">表格</h3>
                <table>
                    <thead>
                        <tr>
                            <th>表头</th>
                            <th>表头</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>单元格</td>
                            <td>单元格</td>
                        </tr>
                        <tr>
                            <td>单元格</td>
                            <td>单元格</td>
                        </tr>
                    </tbody>
                </table>
                <h3 id="其他">其他</h3>
                <p>
                    使用 <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Del</kbd> 重启电脑
                </p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import http from "@/services/index";
import Viewer from "viewerjs";
import "viewerjs/dist/viewer.css";
import hljs from "highlight.js";

const route = useRoute();

useHead({
    // title: "文章页面",
    titleTemplate: "文章页面 | %s",
    meta: [{ name: "description", content: "My amazing site." }],
    link: [
        {
            rel: "stylesheet",
            href: "https://highlightjs.org/static/demo/styles/xcode.css"
        },
        {
            rel: "stylesheet",
            href: "https://cdn.bootcdn.net/ajax/libs/firacode/6.2.0/fira_code.min.css"
        }
    ]
});

/**
 * 获取文章内容
 */
const { data: article } = await http.acticle.get(route.params.id.toString());
console.log("🚀 文章内容 | article", article.value);

onMounted(() => {
    scrollToTop();
    viewerInit();
    hljsInit();
    addCodeNum();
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

function hljsInit() {
    document.querySelectorAll("pre code").forEach((el: any) => {
        console.log(el);
        hljs.highlightElement(el);
    });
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
        let l = e[i].querySelectorAll("ol li");
        l[l.length - 1].remove();
    }
}
</script>

<style lang="less">
#content code,
#content kbd,
#content code * {
    font-family: "Fira Code" !important;
}
</style>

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
    color: var(--text-color1);
}

/* #content 编辑器样式 */
#content a {
    color: #4183c4;
    position: relative;
}

#content a::after {
    content: "";
    display: block;
    width: 0;
    height: 2px;
    position: absolute;
    bottom: -3px;
    left: 50%;
    background-color: #4183c4;
    transform: translateX(-50%);
    -webkit-transform: translateX(-50%);
    -moz-transform: translateX(-50%);
    -ms-transform: translateX(-50%);
    -o-transform: translateX(-50%);
}

#content a:hover::after {
    width: 100%;
}

#content img {
    border-radius: 5px;
    -webkit-border-radius: 5px;
    -moz-border-radius: 5px;
    -ms-border-radius: 5px;
    -o-border-radius: 5px;
    margin: 10px 0;
    cursor: pointer;
}

#content img:hover {
    transform: scale(1.02);
    -webkit-transform: scale(1.02);
    -moz-transform: scale(1.02);
    -ms-transform: scale(1.02);
    -o-transform: scale(1.02);
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
        rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
}

#content h1,
#content h2,
#content h3,
#content h4,
#content h5,
#content h6 {
    position: relative;
    margin-top: 1.5rem;
    margin-bottom: 1.5rem;
    padding: 10px 0;
    font-weight: bold;
    line-height: 1.4;
    cursor: text;
}

#content h1:hover a.anchor,
#content h2:hover a.anchor,
#content h3:hover a.anchor,
#content h4:hover a.anchor,
#content h5:hover a.anchor,
#content h6:hover a.anchor {
    text-decoration: none;
}

#content h1 tt,
#content h1 code {
    font-size: inherit;
}

#content h2 tt,
#content h2 code {
    font-size: inherit;
}

#content h3 tt,
#content h3 code {
    font-size: inherit;
}

#content h4 tt,
#content h4 code {
    font-size: inherit;
}

#content h5 tt,
#content h5 code {
    font-size: inherit;
}

#content h6 tt,
#content h6 code {
    font-size: inherit;
}

#content h1 {
    font-size: 2.25em;
    line-height: 1.2;
    border-bottom: 1px solid #bebebe;
}

#content h2 {
    font-size: 1.75em;
    line-height: 1.225;
    border-bottom: 1px solid #bebebe;
}

#content h3 {
    font-size: 1.5em;
    line-height: 1.43;
}

#content h4 {
    font-size: 1.25em;
}

#content h5 {
    font-size: 1em;
}

#content h6 {
    font-size: 1em;
    color: #777;
}

#content p,
#content blockquote,
#content ul,
#content ol,
#content dl,
#content table {
    margin: 0.8em 0;
}

#content li > ol,
#content li > ul {
    margin: 0 0;
}

#content hr {
    height: 2px;
    padding: 0;
    margin: 16px 0;
    background-color: #e7e7e7;
    border: 0 none;
    overflow: hidden;
    box-sizing: content-box;
}

#content li p.first {
    display: inline-block;
}

#content ul,
#content ol {
    padding-left: 30px;
    list-style-type: disc;
}

#content ul:first-child,
#content ol:first-child {
    margin-top: 0;
}

#content ul:last-child,
#content ol:last-child {
    margin-bottom: 0;
}

#content blockquote {
    border-left: 4px solid var(--active-color);
    padding: 10px 15px;
    color: #777777;
}

#content blockquote p {
    margin: 0;
}

#content blockquote blockquote {
    padding-right: 0;
}

#content table {
    padding: 0;
    word-break: initial;
    border-collapse: collapse;
}

#content table thead tr {
    background-color: var(--table-thead-color);
}

#content table tr th {
    font-weight: bold;
    border-left: 2px solid var(--table-border-color);
    border-right: 2px solid var(--table-border-color);
    text-align: left;
    margin: 0;
    padding: 6px 13px;
}

#content table tbody tr {
    border-top: 2px solid var(--table-border-color);
    margin: 0;
    padding: 0;
}

#content table tbody tr:nth-child(2n) {
    background-color: var(--bg-color5);
}

#content table tbody tr:nth-child(2n + 1) {
    background-color: var(--bg-color5);
}

#content table tr td {
    border-left: 2px solid var(--table-border-color);
    border-right: 2px solid var(--table-border-color);
    text-align: left;
    margin: 0;
    padding: 6px 13px;
}

#content table tr th:first-child,
#content table tr td:first-child {
    border-left-width: 0px;
}

#content table tr th:last-child,
#content table tr td:last-child {
    border-right-width: 0px;
}

#content code,
#content tt {
    background-color: var(--bg-color5);
    border-radius: 3px;
    padding: 0;
    padding: 2px 4px 0px 4px;
    font-size: 0.9em;
}

#content code {
    background-color: var(--bg-color5);
    padding: 0 2px 0 2px;
}

#content p code {
    font-size: 0.9em;
    background-color: var(--bg-color5);
    padding: 0.3em;
    padding-top: 0.15em;
    padding-bottom: 0.15em;
    border-radius: 0.25rem;
}

#content pre {
    background-color: var(--bg-color5);
    padding: 0 20px;
    box-sizing: border-box;
}

#content kbd {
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
</style>

<!--
 * @Author: N0ts
 * @Date: 2022-11-17 19:24:36
 * @Description: main
 * @FilePath: /nuts-blog-web/app.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <div id="blank"></div>
    <div id="main">
        <HeaderCom></HeaderCom>
        <NuxtPage />
        <FooterCom></FooterCom>
    </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="less">
#blank {
    height: 5%;
}

#main {
    width: 1100px;
    min-height: 95%;
    border-radius: 30px;
    background: #ffffff;
    margin: 0 auto;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
        rgba(0, 0, 0, 0.3) 0px 30px 60px -30px;
}
</style>

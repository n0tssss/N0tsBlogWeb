<!--
 * @Author: N0ts
 * @Date: 2023-02-23 16:23:56
 * @Description: 404
 * @FilePath: /nuts-blog-web/pages/error.vue
 * @Mail：mail@n0ts.cn
-->

<template>
    <button @click="handleError">Clear errors</button>
</template>
<script setup lang="ts">
const props = defineProps({
    error: Object
});
const handleError = () => clearError({ redirect: "/" });
</script>

<!-- <template>
    <div>404</div>
</template>

<script setup lang="ts">
useHead({
    // title: "文章页面",
    titleTemplate: "网页跑路啦！ | %s"
});
</script>

<style scoped lang="less"></style> -->

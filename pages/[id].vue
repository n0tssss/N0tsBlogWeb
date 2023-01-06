<!--
 * @Author: N0ts
 * @Date: 2023-01-06 15:01:47
 * @Description: 文章
 * @FilePath: /nuts-blog-web/pages/[id].vue
 * @Mail：mail@n0ts.cn
-->
<template>
    <div>{{ route.params.id }}</div>
</template>

<script setup lang="ts">
const route = useRoute();
</script>

<style scoped lang="less"></style>

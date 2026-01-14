<!-- frontend/src/components/Menu.vue MENU LATERAL GAUCHE -->
<script setup>
import FeedProfile from '../components/FeedProfile.vue';
import Menu from '/src/components/Menu.vue';
import { useRoute } from 'vue-router'

const route = useRoute()
console.log(route.params.userId)

</script>

<template>



</template>

<style scoped>

</style>

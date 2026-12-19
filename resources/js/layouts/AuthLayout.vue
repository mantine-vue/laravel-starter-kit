<script setup lang="ts">
// Also available: '@/layouts/auth/AuthCardLayout.vue' and '@/layouts/auth/AuthSplitLayout.vue'.
import AuthLayout from '@/layouts/auth/AuthSimpleLayout.vue';

const { title = '', description = '' } = defineProps<{
    title?: string;
    description?: string;
}>();
</script>

<template>
    <AuthLayout :title="title" :description="description">
        <slot />
    </AuthLayout>
</template>

<script setup lang="ts">
import { Text } from '@mantine-vue/core';

defineProps<{
    message?: string;
}>();
</script>

<template>
    <Text v-show="message" size="sm" c="red">{{ message }}</Text>
</template>

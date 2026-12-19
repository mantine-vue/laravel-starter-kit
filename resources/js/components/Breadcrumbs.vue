<script setup lang="ts">
import { Anchor, Breadcrumbs, Text } from '@mantine-vue/core';
import { Link } from '@/lib/link';
import type { BreadcrumbItem } from '@/types';

defineProps<{
    breadcrumbs: BreadcrumbItem[];
}>();
</script>

<template>
    <Breadcrumbs separator-margin="xs">
        <template v-for="(item, index) in breadcrumbs" :key="index">
            <Text v-if="index === breadcrumbs.length - 1" size="sm" fw="500">
                {{ item.title }}
            </Text>
            <Anchor
                v-else
                :component="Link"
                :href="item.href"
                size="sm"
                c="dimmed"
            >
                {{ item.title }}
            </Anchor>
        </template>
    </Breadcrumbs>
</template>

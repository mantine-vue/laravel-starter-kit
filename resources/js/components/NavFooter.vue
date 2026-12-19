<script setup lang="ts">
import { NavLink, Stack } from '@mantine-vue/core';
import { toUrl } from '@/lib/utils';
import type { NavItem } from '@/types';

defineProps<{
    items: NavItem[];
}>();
</script>

<template>
    <Stack gap="2">
        <NavLink
            v-for="item in items"
            :key="item.title"
            :href="toUrl(item.href)"
            :label="item.title"
            target="_blank"
            rel="noopener noreferrer"
            c="dimmed"
            style="border-radius: var(--mantine-radius-md)"
        >
            <template v-if="item.icon" #leftSection>
                <component :is="item.icon" :size="18" :stroke="1.5" />
            </template>
        </NavLink>
    </Stack>
</template>

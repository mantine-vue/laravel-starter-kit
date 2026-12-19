<script setup lang="ts">
import { NavLink, Stack, Text } from '@mantine-vue/core';
import { Link } from '@/lib/link';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import type { NavItem } from '@/types';

defineProps<{
    items: NavItem[];
}>();

const { isCurrentUrl } = useCurrentUrl();
</script>

<template>
    <Stack gap="2">
        <Text size="xs" fw="500" c="dimmed" px="sm" pb="xs">Platform</Text>
        <NavLink
            v-for="item in items"
            :key="item.title"
            :component="Link"
            :href="item.href"
            :label="item.title"
            :active="isCurrentUrl(item.href)"
            variant="light"
            color="gray"
            style="border-radius: var(--mantine-radius-md)"
        >
            <template v-if="item.icon" #leftSection>
                <component :is="item.icon" :size="18" :stroke="1.5" />
            </template>
        </NavLink>
    </Stack>
</template>

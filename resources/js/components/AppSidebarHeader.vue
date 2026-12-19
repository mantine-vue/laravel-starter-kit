<script setup lang="ts">
import { ActionIcon, Burger, Group } from '@mantine-vue/core';
import {
    IconLayoutSidebarLeftCollapse,
    IconLayoutSidebarLeftExpand,
} from '@tabler/icons-vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import type { BreadcrumbItem } from '@/types';

withDefaults(
    defineProps<{
        breadcrumbs?: BreadcrumbItem[];
        mobileOpened: boolean;
        desktopOpened: boolean;
    }>(),
    {
        breadcrumbs: () => [],
    },
);

defineEmits<{
    toggleMobile: [];
    toggleDesktop: [];
}>();
</script>

<template>
    <Group h="100%" px="md" gap="sm" wrap="nowrap">
        <Burger
            :opened="mobileOpened"
            hidden-from="sm"
            size="sm"
            aria-label="Toggle navigation"
            @click="$emit('toggleMobile')"
        />
        <ActionIcon
            visible-from="sm"
            variant="subtle"
            color="gray"
            aria-label="Toggle sidebar"
            @click="$emit('toggleDesktop')"
        >
            <IconLayoutSidebarLeftCollapse
                v-if="desktopOpened"
                :size="18"
                :stroke="1.5"
            />
            <IconLayoutSidebarLeftExpand v-else :size="18" :stroke="1.5" />
        </ActionIcon>
        <Breadcrumbs v-if="breadcrumbs.length > 0" :breadcrumbs="breadcrumbs" />
    </Group>
</template>

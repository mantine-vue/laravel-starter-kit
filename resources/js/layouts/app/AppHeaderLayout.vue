<script setup lang="ts">
import { AppShell, Container } from '@mantine-vue/core';
import AppHeader from '@/components/AppHeader.vue';
import type { BreadcrumbItem } from '@/types';

const props = withDefaults(
    defineProps<{
        breadcrumbs?: BreadcrumbItem[];
    }>(),
    {
        breadcrumbs: () => [],
    },
);
</script>

<template>
    <AppShell :header="{ height: props.breadcrumbs.length > 1 ? 110 : 64 }">
        <AppShell.Header>
            <AppHeader :breadcrumbs="breadcrumbs" />
        </AppShell.Header>

        <AppShell.Main>
            <Container size="xl" py="md">
                <slot />
            </Container>
        </AppShell.Main>
    </AppShell>
</template>

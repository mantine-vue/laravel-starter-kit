<script setup lang="ts">
import { router, usePage } from '@inertiajs/vue3';
import { AppShell } from '@mantine-vue/core';
import { onUnmounted, ref } from 'vue';
import AppSidebar from '@/components/AppSidebar.vue';
import AppSidebarHeader from '@/components/AppSidebarHeader.vue';
import type { BreadcrumbItem } from '@/types';

withDefaults(
    defineProps<{
        breadcrumbs?: BreadcrumbItem[];
    }>(),
    {
        breadcrumbs: () => [],
    },
);

const page = usePage();
const mobileOpened = ref(false);
const desktopOpened = ref(page.props.sidebarOpen !== false);

const toggleDesktop = () => {
    desktopOpened.value = !desktopOpened.value;
    document.cookie = `sidebar_state=${desktopOpened.value};path=/;max-age=${60 * 60 * 24 * 7}`;
};

const removeNavigateListener = router.on('navigate', () => {
    mobileOpened.value = false;
});

onUnmounted(removeNavigateListener);
</script>

<template>
    <AppShell
        layout="alt"
        padding="md"
        :header="{ height: 60 }"
        :navbar="{
            width: 280,
            breakpoint: 'sm',
            collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
        }"
    >
        <AppShell.Header>
            <AppSidebarHeader
                :breadcrumbs="breadcrumbs"
                :mobile-opened="mobileOpened"
                :desktop-opened="desktopOpened"
                @toggle-mobile="mobileOpened = !mobileOpened"
                @toggle-desktop="toggleDesktop"
            />
        </AppShell.Header>

        <AppShell.Navbar p="sm">
            <AppSidebar />
        </AppShell.Navbar>

        <AppShell.Main>
            <slot />
        </AppShell.Main>
    </AppShell>
</template>

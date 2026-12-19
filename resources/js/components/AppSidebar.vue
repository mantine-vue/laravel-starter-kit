<script setup lang="ts">
import { AppShell, ScrollArea, UnstyledButton } from '@mantine-vue/core';
import { IconBook, IconBrandGithub, IconLayoutGrid } from '@tabler/icons-vue';
import { Link } from '@/lib/link';
import AppLogo from '@/components/AppLogo.vue';
import NavFooter from '@/components/NavFooter.vue';
import NavMain from '@/components/NavMain.vue';
import NavUser from '@/components/NavUser.vue';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: IconLayoutGrid,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/vue-starter-kit',
        icon: IconBrandGithub,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#vue',
        icon: IconBook,
    },
];
</script>

<template>
    <AppShell.Section py="xs">
        <UnstyledButton :component="Link" :href="dashboard()" px="xs">
            <AppLogo />
        </UnstyledButton>
    </AppShell.Section>

    <AppShell.Section grow :component="ScrollArea" my="md">
        <NavMain :items="mainNavItems" />
    </AppShell.Section>

    <AppShell.Section>
        <NavFooter :items="footerNavItems" />
        <NavUser />
    </AppShell.Section>
</template>

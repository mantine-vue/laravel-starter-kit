<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import {
    ActionIcon,
    Avatar,
    Box,
    Burger,
    Button,
    Container,
    Divider,
    Drawer,
    Group,
    Menu,
    NavLink,
    Stack,
    Tooltip,
    UnstyledButton,
} from '@mantine-vue/core';
import {
    IconBook,
    IconBrandGithub,
    IconLayoutGrid,
    IconSearch,
} from '@tabler/icons-vue';
import { computed, ref } from 'vue';
import { Link } from '@/lib/link';
import AppLogo from '@/components/AppLogo.vue';
import Breadcrumbs from '@/components/Breadcrumbs.vue';
import UserMenuContent from '@/components/UserMenuContent.vue';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { getInitials } from '@/composables/useInitials';
import { toUrl } from '@/lib/utils';
import { dashboard } from '@/routes';
import type { BreadcrumbItem, NavItem } from '@/types';

const props = withDefaults(
    defineProps<{
        breadcrumbs?: BreadcrumbItem[];
    }>(),
    {
        breadcrumbs: () => [],
    },
);

const page = usePage();
const auth = computed(() => page.props.auth);
const drawerOpened = ref(false);
const { isCurrentUrl } = useCurrentUrl();

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: IconLayoutGrid,
    },
];

const rightNavItems: NavItem[] = [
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
    <Box>
        <Container size="xl" h="64px">
            <Group h="100%" justify="space-between" wrap="nowrap">
                <Group gap="md" wrap="nowrap">
                    <Burger
                        :opened="drawerOpened"
                        hidden-from="lg"
                        size="sm"
                        aria-label="Toggle navigation"
                        @click="drawerOpened = !drawerOpened"
                    />
                    <UnstyledButton :component="Link" :href="dashboard()">
                        <AppLogo />
                    </UnstyledButton>
                    <Group gap="4" visible-from="lg" ml="md">
                        <Button
                            v-for="item in mainNavItems"
                            :key="item.title"
                            :component="Link"
                            :href="item.href"
                            :variant="
                                isCurrentUrl(item.href) ? 'light' : 'subtle'
                            "
                            color="gray"
                            size="sm"
                        >
                            <template v-if="item.icon" #leftSection>
                                <component
                                    :is="item.icon"
                                    :size="16"
                                    :stroke="1.5"
                                />
                            </template>
                            {{ item.title }}
                        </Button>
                    </Group>
                </Group>

                <Group gap="xs" wrap="nowrap">
                    <ActionIcon
                        variant="subtle"
                        color="gray"
                        size="lg"
                        aria-label="Search"
                    >
                        <IconSearch :size="18" :stroke="1.5" />
                    </ActionIcon>
                    <Group gap="xs" visible-from="lg">
                        <Tooltip
                            v-for="item in rightNavItems"
                            :key="item.title"
                            :label="item.title"
                        >
                            <ActionIcon
                                component="a"
                                :href="toUrl(item.href)"
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="subtle"
                                color="gray"
                                size="lg"
                                :aria-label="item.title"
                            >
                                <component
                                    :is="item.icon"
                                    :size="18"
                                    :stroke="1.5"
                                />
                            </ActionIcon>
                        </Tooltip>
                    </Group>
                    <Menu position="bottom-end" :width="260" shadow="md">
                        <Menu.Target>
                            <UnstyledButton aria-label="Open user menu">
                                <Avatar
                                    :src="auth.user.avatar || null"
                                    :alt="auth.user.name"
                                    radius="xl"
                                >
                                    {{ getInitials(auth.user.name) }}
                                </Avatar>
                            </UnstyledButton>
                        </Menu.Target>
                        <Menu.Dropdown>
                            <UserMenuContent :user="auth.user" />
                        </Menu.Dropdown>
                    </Menu>
                </Group>
            </Group>
        </Container>

        <template v-if="props.breadcrumbs.length > 1">
            <Divider />
            <Container size="xl" py="sm">
                <Breadcrumbs :breadcrumbs="breadcrumbs" />
            </Container>
        </template>

        <Drawer
            :opened="drawerOpened"
            size="xs"
            padding="md"
            title="Navigation menu"
            hidden-from="lg"
            @close="drawerOpened = false"
        >
            <Stack justify="space-between" h="100%">
                <Stack gap="2">
                    <NavLink
                        v-for="item in mainNavItems"
                        :key="item.title"
                        :component="Link"
                        :href="item.href"
                        :label="item.title"
                        :active="isCurrentUrl(item.href)"
                        @click="drawerOpened = false"
                    >
                        <template v-if="item.icon" #leftSection>
                            <component
                                :is="item.icon"
                                :size="18"
                                :stroke="1.5"
                            />
                        </template>
                    </NavLink>
                </Stack>
                <Stack gap="2">
                    <NavLink
                        v-for="item in rightNavItems"
                        :key="item.title"
                        :href="toUrl(item.href)"
                        :label="item.title"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <template v-if="item.icon" #leftSection>
                            <component
                                :is="item.icon"
                                :size="18"
                                :stroke="1.5"
                            />
                        </template>
                    </NavLink>
                </Stack>
            </Stack>
        </Drawer>
    </Box>
</template>

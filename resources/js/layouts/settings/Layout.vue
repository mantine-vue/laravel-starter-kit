<script setup lang="ts">
import { Box, Divider, Flex, NavLink, Stack } from '@mantine-vue/core';
import { IconLock, IconPalette, IconUser } from '@tabler/icons-vue';
import { Link } from '@/lib/link';
import Heading from '@/components/Heading.vue';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { toUrl } from '@/lib/utils';
import { edit as editAppearance } from '@/routes/appearance';
import { edit as editProfile } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profile',
        href: editProfile(),
        icon: IconUser,
    },
    {
        title: 'Security',
        href: editSecurity(),
        icon: IconLock,
    },
    {
        title: 'Appearance',
        href: editAppearance(),
        icon: IconPalette,
    },
];

const { isCurrentOrParentUrl } = useCurrentUrl();
</script>

<template>
    <Box px="md" py="lg">
        <Heading
            title="Settings"
            description="Manage your profile and account settings"
        />

        <Flex
            :direction="{ base: 'column', md: 'row' }"
            :gap="{ base: 'lg', md: 'xl' }"
        >
            <Box component="aside" :w="{ base: '100%', md: 220 }">
                <Stack component="nav" gap="2" aria-label="Settings">
                    <NavLink
                        v-for="item in sidebarNavItems"
                        :key="toUrl(item.href)"
                        :component="Link"
                        :href="item.href"
                        :label="item.title"
                        :active="isCurrentOrParentUrl(item.href)"
                        variant="light"
                        color="gray"
                        style="border-radius: var(--mantine-radius-md)"
                    >
                        <template v-if="item.icon" #leftSection>
                            <component
                                :is="item.icon"
                                :size="16"
                                :stroke="1.5"
                            />
                        </template>
                    </NavLink>
                </Stack>
            </Box>

            <Divider hidden-from="md" />

            <Box component="section" style="flex: 1" maw="640">
                <Stack gap="xl">
                    <slot />
                </Stack>
            </Box>
        </Flex>
    </Box>
</template>

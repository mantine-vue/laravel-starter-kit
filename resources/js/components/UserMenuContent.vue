<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { Menu } from '@mantine-vue/core';
import { IconLogout, IconSettings } from '@tabler/icons-vue';
import { Link } from '@/lib/link';
import UserInfo from '@/components/UserInfo.vue';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import type { User } from '@/types';

defineProps<{
    user: User;
}>();

const handleLogout = () => {
    router.flushAll();
};
</script>

<template>
    <Menu.Label>
        <UserInfo :user="user" :show-email="true" />
    </Menu.Label>
    <Menu.Divider />
    <Menu.Item :component="Link" :href="edit()" prefetch>
        <template #leftSection>
            <IconSettings :size="16" :stroke="1.5" />
        </template>
        Settings
    </Menu.Item>
    <Menu.Divider />
    <Menu.Item
        :component="Link"
        :href="logout()"
        as="button"
        data-test="logout-button"
        @click="handleLogout"
    >
        <template #leftSection>
            <IconLogout :size="16" :stroke="1.5" />
        </template>
        Log out
    </Menu.Item>
</template>

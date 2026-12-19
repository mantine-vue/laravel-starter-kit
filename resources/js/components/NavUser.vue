<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { Group, Menu, UnstyledButton } from '@mantine-vue/core';
import { IconSelector } from '@tabler/icons-vue';
import { computed } from 'vue';
import UserInfo from '@/components/UserInfo.vue';
import UserMenuContent from '@/components/UserMenuContent.vue';
import classes from './NavUser.module.css';

const page = usePage();
const user = computed(() => page.props.auth.user);
</script>

<template>
    <Menu position="top-end" :width="260" with-arrow shadow="md">
        <Menu.Target>
            <UnstyledButton
                :class="classes.button"
                data-test="sidebar-menu-button"
            >
                <Group justify="space-between" wrap="nowrap" gap="xs">
                    <UserInfo :user="user" />
                    <IconSelector :size="16" :stroke="1.5" />
                </Group>
            </UnstyledButton>
        </Menu.Target>
        <Menu.Dropdown>
            <UserMenuContent :user="user" />
        </Menu.Dropdown>
    </Menu>
</template>

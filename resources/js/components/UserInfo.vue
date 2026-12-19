<script setup lang="ts">
import { Avatar, Group, Stack, Text } from '@mantine-vue/core';
import { getInitials } from '@/composables/useInitials';
import type { User } from '@/types';

type Props = {
    user: User;
    showEmail?: boolean;
};

withDefaults(defineProps<Props>(), {
    showEmail: false,
});
</script>

<template>
    <Group gap="sm" wrap="nowrap" style="min-width: 0">
        <Avatar :src="user.avatar || null" :alt="user.name" radius="md">
            {{ getInitials(user.name) }}
        </Avatar>
        <Stack gap="0" style="min-width: 0; flex: 1">
            <Text size="sm" fw="500" truncate>{{ user.name }}</Text>
            <Text v-if="showEmail" size="xs" c="dimmed" truncate>
                {{ user.email }}
            </Text>
        </Stack>
    </Group>
</template>

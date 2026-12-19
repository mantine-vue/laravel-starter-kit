<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { Paper, Stack, Text, ThemeIcon } from '@mantine-vue/core';
import { IconKey } from '@tabler/icons-vue';
import { destroy } from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController';
import Heading from '@/components/Heading.vue';
import PasskeyItem from '@/components/PasskeyItem.vue';
import PasskeyRegister from '@/components/PasskeyRegister.vue';
import type { Passkey } from '@/types/auth';

export type Props = {
    canManagePasskeys?: boolean;
    passkeys?: Passkey[];
};

withDefaults(defineProps<Props>(), {
    canManagePasskeys: false,
    passkeys: () => [],
});

const handleDelete = (id: number, onError: () => void) => {
    router.delete(destroy.url(id), {
        preserveScroll: true,
        onError,
    });
};

const handleRegisterSuccess = () => {
    router.reload();
};
</script>

<template>
    <Stack v-if="canManagePasskeys" gap="lg">
        <Heading
            variant="small"
            title="Passkeys"
            description="Manage your passkeys for passwordless sign-in"
        />

        <Paper withBorder radius="md">
            <template v-if="passkeys.length">
                <PasskeyItem
                    v-for="passkey in passkeys"
                    :key="passkey.id"
                    :passkey="passkey"
                    @remove="handleDelete"
                />
            </template>
            <Stack v-else align="center" gap="xs" py="xl" px="md" ta="center">
                <ThemeIcon variant="light" color="gray" size="xl" radius="xl">
                    <IconKey :size="22" :stroke="1.5" />
                </ThemeIcon>
                <Text size="sm" fw="500">No passkeys yet</Text>
                <Text size="sm" c="dimmed">
                    Add a passkey to sign in without a password
                </Text>
            </Stack>
        </Paper>

        <PasskeyRegister @success="handleRegisterSuccess" />
    </Stack>
</template>

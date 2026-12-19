<script setup lang="ts">
import type { UrlMethodPair } from '@inertiajs/core';
import { router } from '@inertiajs/vue3';
import { usePasskeyVerify } from '@laravel/passkeys/vue';
import { Button, Divider, Stack } from '@mantine-vue/core';
import { IconKey } from '@tabler/icons-vue';
import InputError from '@/components/InputError.vue';

type Props = {
    routes?: {
        options: UrlMethodPair;
        submit: UrlMethodPair;
    };
    label?: string;
    loadingLabel?: string;
    separator?: string;
};

const props = defineProps<Props>();

const { verify, isLoading, error, isSupported } = usePasskeyVerify({
    ...(props.routes
        ? {
              routes: {
                  options: props.routes.options.url,
                  submit: props.routes.submit.url,
              },
          }
        : {}),
    onSuccess: (response) => {
        router.visit(response.redirect ?? '/dashboard');
    },
});
</script>

<template>
    <Stack v-if="isSupported" gap="lg">
        <Stack gap="xs">
            <Button
                type="button"
                variant="default"
                fullWidth
                :loading="isLoading"
                @click="verify"
            >
                <template #leftSection>
                    <IconKey :size="16" />
                </template>
                {{
                    isLoading
                        ? (props.loadingLabel ?? 'Authenticating...')
                        : (props.label ?? 'Sign in with a passkey')
                }}
            </Button>
            <InputError v-if="error" :message="error" />
        </Stack>
        <Divider
            :label="props.separator ?? 'Or continue with email'"
            label-position="center"
        />
    </Stack>
</template>

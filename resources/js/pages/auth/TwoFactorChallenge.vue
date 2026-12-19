<script setup lang="ts">
import { Form, Head, setLayoutProps } from '@inertiajs/vue3';
import {
    Anchor,
    Button,
    Center,
    PinInput,
    Stack,
    Text,
    TextInput,
} from '@mantine-vue/core';
import { computed, ref, watchEffect } from 'vue';
import InputError from '@/components/InputError.vue';
import { store } from '@/routes/two-factor/login';
import type { TwoFactorConfigContent } from '@/types';

const showRecoveryInput = ref<boolean>(false);
const code = ref<string>('');

const authConfigContent = computed<TwoFactorConfigContent>(() => {
    if (showRecoveryInput.value) {
        return {
            title: 'Recovery code',
            description:
                'Please confirm access to your account by entering one of your emergency recovery codes.',
            buttonText: 'login using an authentication code',
        };
    }

    return {
        title: 'Authentication code',
        description:
            'Enter the authentication code provided by your authenticator application.',
        buttonText: 'login using a recovery code',
    };
});

watchEffect(() => {
    setLayoutProps({
        title: authConfigContent.value.title,
        description: authConfigContent.value.description,
    });
});

const toggleRecoveryMode = (clearErrors: () => void): void => {
    showRecoveryInput.value = !showRecoveryInput.value;
    clearErrors();
    code.value = '';
};
</script>

<template>
    <Head title="Two-factor authentication" />

    <Form
        v-if="!showRecoveryInput"
        v-bind="store.form()"
        reset-on-error
        @error="code = ''"
        #default="{ errors, processing, clearErrors }"
    >
        <input type="hidden" name="code" :value="code" />
        <Stack gap="md">
            <Center>
                <PinInput
                    v-model="code"
                    :length="6"
                    type="number"
                    one-time-code
                    auto-focus
                    :disabled="processing"
                    :error="!!errors.code"
                    aria-label="Authentication code"
                />
            </Center>
            <InputError :message="errors.code" />
            <Button type="submit" fullWidth :loading="processing"
                >Continue</Button
            >
            <Text ta="center" size="sm" c="dimmed">
                or you can
                <Anchor
                    component="button"
                    type="button"
                    inherit
                    @click="toggleRecoveryMode(clearErrors)"
                >
                    {{ authConfigContent.buttonText }}
                </Anchor>
            </Text>
        </Stack>
    </Form>

    <Form
        v-else
        v-bind="store.form()"
        reset-on-error
        #default="{ errors, processing, clearErrors }"
    >
        <Stack gap="md">
            <TextInput
                name="recovery_code"
                placeholder="Enter recovery code"
                autofocus
                required
                :error="errors.recovery_code"
            />
            <Button type="submit" fullWidth :loading="processing"
                >Continue</Button
            >
            <Text ta="center" size="sm" c="dimmed">
                or you can
                <Anchor
                    component="button"
                    type="button"
                    inherit
                    @click="toggleRecoveryMode(clearErrors)"
                >
                    {{ authConfigContent.buttonText }}
                </Anchor>
            </Text>
        </Stack>
    </Form>
</template>

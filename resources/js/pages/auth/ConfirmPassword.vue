<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Button, PasswordInput, Stack } from '@mantine-vue/core';
import { store } from '@/routes/password/confirm';
/* @chisel-passkeys */
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import PasskeyVerify from '@/components/PasskeyVerify.vue';
/* @end-chisel-passkeys */

defineOptions({
    layout: {
        title: 'Confirm password',
        description:
            'This is a secure area of the application. Please confirm your password before continuing.',
    },
});
</script>

<template>
    <Head title="Confirm password" />

    <Stack gap="lg">
        <!-- @chisel-passkeys -->
        <PasskeyVerify
            :routes="{
                options: confirmOptions(),
                submit: confirmStore(),
            }"
            label="Confirm with passkey"
            loading-label="Confirming..."
            separator="Or confirm with password"
        />
        <!-- @end-chisel-passkeys -->

        <Form
            v-bind="store.form()"
            reset-on-success
            v-slot="{ errors, processing }"
        >
            <Stack gap="md">
                <PasswordInput
                    id="password"
                    name="password"
                    label="Password"
                    autocomplete="current-password"
                    required
                    autofocus
                    :error="errors.password"
                />
                <Button
                    type="submit"
                    fullWidth
                    :loading="processing"
                    data-test="confirm-password-button"
                >
                    Confirm password
                </Button>
            </Stack>
        </Form>
    </Stack>
</template>

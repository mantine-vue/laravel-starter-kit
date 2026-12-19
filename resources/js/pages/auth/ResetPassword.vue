<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Button, PasswordInput, Stack, TextInput } from '@mantine-vue/core';
import { update } from '@/routes/password';

defineOptions({
    layout: {
        title: 'Reset password',
        description: 'Please enter your new password below',
    },
});

defineProps<{
    token: string;
    email: string;
    passwordRules: string;
}>();
</script>

<template>
    <Head title="Reset password" />

    <Form
        v-bind="update.form()"
        :transform="(data) => ({ ...data, token, email })"
        :reset-on-success="['password', 'password_confirmation']"
        v-slot="{ errors, processing }"
    >
        <Stack gap="md">
            <TextInput
                id="email"
                type="email"
                name="email"
                label="Email"
                autocomplete="email"
                :default-value="email"
                readonly
                :error="errors.email"
            />
            <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="Password"
                autocomplete="new-password"
                autofocus
                :passwordrules="passwordRules"
                :error="errors.password"
            />
            <PasswordInput
                id="password_confirmation"
                name="password_confirmation"
                label="Confirm password"
                placeholder="Confirm password"
                autocomplete="new-password"
                :passwordrules="passwordRules"
                :error="errors.password_confirmation"
            />
            <Button
                type="submit"
                fullWidth
                mt="xs"
                :loading="processing"
                data-test="reset-password-button"
            >
                Reset password
            </Button>
        </Stack>
    </Form>
</template>

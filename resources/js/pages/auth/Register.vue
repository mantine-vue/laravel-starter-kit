<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import {
    Button,
    PasswordInput,
    Stack,
    Text,
    TextInput,
} from '@mantine-vue/core';
import TextLink from '@/components/TextLink.vue';
import { login } from '@/routes';
import { store } from '@/routes/register';

defineProps<{
    passwordRules: string;
}>();

defineOptions({
    layout: {
        title: 'Create an account',
        description: 'Enter your details below to create your account',
    },
});
</script>

<template>
    <Head title="Register" />

    <Form
        v-bind="store.form()"
        :reset-on-success="['password', 'password_confirmation']"
        v-slot="{ errors, processing }"
    >
        <Stack gap="md">
            <TextInput
                id="name"
                name="name"
                label="Name"
                placeholder="Full name"
                autocomplete="name"
                required
                autofocus
                :tabindex="1"
                :error="errors.name"
            />
            <TextInput
                id="email"
                type="email"
                name="email"
                label="Email address"
                placeholder="email@example.com"
                autocomplete="email"
                required
                :tabindex="2"
                :error="errors.email"
            />
            <PasswordInput
                id="password"
                name="password"
                label="Password"
                placeholder="Password"
                autocomplete="new-password"
                required
                :tabindex="3"
                :passwordrules="passwordRules"
                :error="errors.password"
            />
            <PasswordInput
                id="password_confirmation"
                name="password_confirmation"
                label="Confirm password"
                placeholder="Confirm password"
                autocomplete="new-password"
                required
                :tabindex="4"
                :passwordrules="passwordRules"
                :error="errors.password_confirmation"
            />
            <Button
                type="submit"
                fullWidth
                mt="xs"
                :tabindex="5"
                :loading="processing"
                data-test="register-user-button"
            >
                Create account
            </Button>
        </Stack>

        <Text ta="center" size="sm" c="dimmed" mt="lg">
            Already have an account?
            <TextLink :href="login()" :tabindex="6">Log in</TextLink>
        </Text>
    </Form>
</template>

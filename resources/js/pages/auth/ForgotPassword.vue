<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Alert, Button, Stack, Text, TextInput } from '@mantine-vue/core';
import TextLink from '@/components/TextLink.vue';
import { login } from '@/routes';
import { email } from '@/routes/password';

defineOptions({
    layout: {
        title: 'Forgot password',
        description: 'Enter your email to receive a password reset link',
    },
});

defineProps<{
    status?: string;
}>();
</script>

<template>
    <Head title="Forgot password" />

    <Alert v-if="status" color="teal" variant="light" mb="lg">
        {{ status }}
    </Alert>

    <Form v-bind="email.form()" v-slot="{ errors, processing }">
        <Stack gap="md">
            <TextInput
                id="email"
                type="email"
                name="email"
                label="Email address"
                placeholder="email@example.com"
                autocomplete="off"
                autofocus
                :error="errors.email"
            />
            <Button
                type="submit"
                fullWidth
                :loading="processing"
                data-test="email-password-reset-link-button"
            >
                Email password reset link
            </Button>
        </Stack>
    </Form>

    <Text ta="center" size="sm" c="dimmed" mt="lg">
        Or, return to
        <TextLink :href="login()">log in</TextLink>
    </Text>
</template>

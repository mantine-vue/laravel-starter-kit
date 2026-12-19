<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import {
    Alert,
    Button,
    Checkbox,
    Group,
    PasswordInput,
    Stack,
    Text,
    TextInput,
} from '@mantine-vue/core';
import TextLink from '@/components/TextLink.vue';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */
import { store } from '@/routes/login';
import { request } from '@/routes/password';
/* @chisel-passkeys */
import PasskeyVerify from '@/components/PasskeyVerify.vue';
/* @end-chisel-passkeys */

defineOptions({
    layout: {
        title: 'Log in to your account',
        description: 'Enter your email and password below to log in',
    },
});

defineProps<{
    status?: string;
    canResetPassword: boolean;
}>();
</script>

<template>
    <Head title="Log in" />

    <Alert v-if="status" color="teal" variant="light" mb="lg">
        {{ status }}
    </Alert>

    <Stack gap="lg">
        <!-- @chisel-passkeys -->
        <PasskeyVerify />
        <!-- @end-chisel-passkeys -->

        <Form
            v-bind="store.form()"
            :reset-on-success="['password']"
            v-slot="{ errors, processing }"
        >
            <Stack gap="md">
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    label="Email address"
                    placeholder="email@example.com"
                    autocomplete="email"
                    required
                    autofocus
                    :tabindex="1"
                    :error="errors.email"
                />

                <Stack gap="4">
                    <Group justify="space-between">
                        <Text
                            component="label"
                            for="password"
                            size="sm"
                            fw="500"
                        >
                            Password
                        </Text>
                        <Text v-if="canResetPassword" size="sm">
                            <TextLink :href="request()" :tabindex="5">
                                Forgot your password?
                            </TextLink>
                        </Text>
                    </Group>
                    <PasswordInput
                        id="password"
                        name="password"
                        placeholder="Password"
                        autocomplete="current-password"
                        required
                        :tabindex="2"
                        :error="errors.password"
                    />
                </Stack>

                <Checkbox
                    id="remember"
                    name="remember"
                    label="Remember me"
                    :tabindex="3"
                />

                <Button
                    type="submit"
                    fullWidth
                    mt="xs"
                    :tabindex="4"
                    :loading="processing"
                    data-test="login-button"
                >
                    Log in
                </Button>
            </Stack>

            <!-- @chisel-registration -->
            <Text ta="center" size="sm" c="dimmed" mt="lg">
                Don't have an account?
                <TextLink :href="register()" :tabindex="5">Sign up</TextLink>
            </Text>
            <!-- @end-chisel-registration -->
        </Form>
    </Stack>
</template>

<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Alert, Button, Stack, Text } from '@mantine-vue/core';
import TextLink from '@/components/TextLink.vue';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

defineOptions({
    layout: {
        title: 'Email verification',
        description:
            'Please verify your email address by clicking on the link we just emailed to you.',
    },
});

defineProps<{
    status?: string;
}>();
</script>

<template>
    <Head title="Email verification" />

    <Alert
        v-if="status === 'verification-link-sent'"
        color="teal"
        variant="light"
        mb="lg"
    >
        A new verification link has been sent to the email address you provided
        during registration.
    </Alert>

    <Form v-bind="send.form()" v-slot="{ processing }">
        <Stack align="center" gap="md">
            <Button
                type="submit"
                variant="default"
                fullWidth
                :loading="processing"
            >
                Resend verification email
            </Button>
            <Text size="sm">
                <TextLink :href="logout()" as="button">Log out</TextLink>
            </Text>
        </Stack>
    </Form>
</template>

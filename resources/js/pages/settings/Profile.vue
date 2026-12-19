<script setup lang="ts">
import { Form, Head, usePage } from '@inertiajs/vue3';
/* @chisel-email-verification */
import { Alert, Anchor } from '@mantine-vue/core';
/* @end-chisel-email-verification */
import { Button, Stack, Text, TextInput } from '@mantine-vue/core';
import { computed } from 'vue';
import DeleteUser from '@/components/DeleteUser.vue';
import Heading from '@/components/Heading.vue';
import { edit, update } from '@/routes/profile';
/* @chisel-email-verification */
import { Link } from '@/lib/link';
import { send } from '@/routes/verification';
/* @end-chisel-email-verification */

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Profile settings',
                href: edit(),
            },
        ],
    },
});

const page = usePage();
const user = computed(() => page.props.auth.user);
</script>

<template>
    <Head title="Profile settings" />

    <Stack gap="lg">
        <Heading
            variant="small"
            title="Profile"
            description="Update your name and email address"
        />

        <Form v-bind="update.form()" v-slot="{ errors, processing }">
            <Stack gap="md">
                <TextInput
                    id="name"
                    name="name"
                    label="Name"
                    placeholder="Full name"
                    autocomplete="name"
                    required
                    :default-value="user.name"
                    :error="errors.name"
                />
                <TextInput
                    id="email"
                    type="email"
                    name="email"
                    label="Email address"
                    placeholder="Email address"
                    autocomplete="username"
                    required
                    :default-value="user.email"
                    :error="errors.email"
                />

                <!-- @chisel-email-verification -->
                <div
                    v-if="page.props.mustVerifyEmail && !user.email_verified_at"
                >
                    <Text size="sm" c="dimmed">
                        Your email address is unverified.
                        <Anchor
                            :component="Link"
                            :href="send()"
                            as="button"
                            inherit
                            underline="always"
                        >
                            Click here to re-send the verification email.
                        </Anchor>
                    </Text>
                    <Alert
                        v-if="page.props.status === 'verification-link-sent'"
                        color="teal"
                        variant="light"
                        mt="sm"
                    >
                        A new verification link has been sent to your email
                        address.
                    </Alert>
                </div>
                <!-- @end-chisel-email-verification -->

                <div>
                    <Button
                        type="submit"
                        :loading="processing"
                        data-test="update-profile-button"
                    >
                        Save
                    </Button>
                </div>
            </Stack>
        </Form>
    </Stack>

    <DeleteUser />
</template>

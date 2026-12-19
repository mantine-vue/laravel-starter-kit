<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Button, Divider, PasswordInput, Stack } from '@mantine-vue/core';
import Heading from '@/components/Heading.vue';
import { edit } from '@/routes/security';
import { update } from '@/routes/user-password';
/* @chisel-passkeys */
import type { Props as ManagePasskeysProps } from '@/components/ManagePasskeys.vue';
import ManagePasskeys from '@/components/ManagePasskeys.vue';
/* @end-chisel-passkeys */
/* @chisel-2fa */
import type { Props as ManageTwoFactorProps } from '@/components/ManageTwoFactor.vue';
import ManageTwoFactor from '@/components/ManageTwoFactor.vue';
/* @end-chisel-2fa */

// oxfmt-ignore
type Props = {
    passwordRules: string;
} /* @chisel-passkeys */ & ManagePasskeysProps /* @end-chisel-passkeys */ /* @chisel-2fa */ &
    ManageTwoFactorProps; /* @end-chisel-2fa */

const props = defineProps<Props>();

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Security settings',
                href: edit(),
            },
        ],
    },
});
</script>

<template>
    <Head title="Security settings" />

    <Stack gap="lg">
        <Heading
            variant="small"
            title="Update password"
            description="Ensure your account is using a long, random password to stay secure"
        />

        <Form
            v-bind="update.form()"
            :options="{
                preserveScroll: true,
            }"
            reset-on-success
            :reset-on-error="[
                'password',
                'password_confirmation',
                'current_password',
            ]"
            v-slot="{ errors, processing }"
        >
            <Stack gap="md">
                <PasswordInput
                    id="current_password"
                    name="current_password"
                    label="Current password"
                    placeholder="Current password"
                    autocomplete="current-password"
                    :error="errors.current_password"
                />
                <PasswordInput
                    id="password"
                    name="password"
                    label="New password"
                    placeholder="New password"
                    autocomplete="new-password"
                    :passwordrules="props.passwordRules"
                    :error="errors.password"
                />
                <PasswordInput
                    id="password_confirmation"
                    name="password_confirmation"
                    label="Confirm password"
                    placeholder="Confirm password"
                    autocomplete="new-password"
                    :passwordrules="props.passwordRules"
                    :error="errors.password_confirmation"
                />
                <div>
                    <Button
                        type="submit"
                        :loading="processing"
                        data-test="update-password-button"
                    >
                        Save
                    </Button>
                </div>
            </Stack>
        </Form>
    </Stack>

    <!-- @chisel-2fa -->
    <Divider />
    <ManageTwoFactor
        :can-manage-two-factor="canManageTwoFactor"
        :requires-confirmation="requiresConfirmation"
        :two-factor-enabled="twoFactorEnabled"
    />
    <!-- @end-chisel-2fa -->

    <!-- @chisel-passkeys -->
    <Divider />
    <ManagePasskeys
        :can-manage-passkeys="canManagePasskeys"
        :passkeys="passkeys"
    />
    <!-- @end-chisel-passkeys -->
</template>

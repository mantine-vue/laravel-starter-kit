<script setup lang="ts">
import { Form } from '@inertiajs/vue3';
import { Badge, Button, Group, Stack, Text } from '@mantine-vue/core';
import { IconShieldCheck } from '@tabler/icons-vue';
import { onUnmounted, ref } from 'vue';
import Heading from '@/components/Heading.vue';
import TwoFactorRecoveryCodes from '@/components/TwoFactorRecoveryCodes.vue';
import TwoFactorSetupModal from '@/components/TwoFactorSetupModal.vue';
import { useTwoFactorAuth } from '@/composables/useTwoFactorAuth';
import { disable, enable } from '@/routes/two-factor';

export type Props = {
    canManageTwoFactor?: boolean;
    requiresConfirmation?: boolean;
    twoFactorEnabled?: boolean;
};

withDefaults(defineProps<Props>(), {
    canManageTwoFactor: false,
    requiresConfirmation: false,
    twoFactorEnabled: false,
});

const { hasSetupData, clearTwoFactorAuthData } = useTwoFactorAuth();
const showSetupModal = ref<boolean>(false);

onUnmounted(() => clearTwoFactorAuthData());
</script>

<template>
    <Stack v-if="canManageTwoFactor" gap="lg">
        <Group justify="space-between" align="flex-start" wrap="nowrap">
            <Heading
                variant="small"
                title="Two-factor authentication"
                description="Manage your two-factor authentication settings"
            />
            <Badge :color="twoFactorEnabled ? 'teal' : 'gray'" variant="light">
                {{ twoFactorEnabled ? 'Enabled' : 'Disabled' }}
            </Badge>
        </Group>

        <Stack v-if="!twoFactorEnabled" gap="md" align="flex-start">
            <Text size="sm" c="dimmed">
                When you enable two-factor authentication, you will be prompted
                for a secure pin during login. This pin can be retrieved from a
                TOTP-supported application on your phone.
            </Text>
            <Button v-if="hasSetupData" @click="showSetupModal = true">
                <template #leftSection>
                    <IconShieldCheck :size="16" />
                </template>
                Continue setup
            </Button>
            <Form
                v-else
                v-bind="enable.form()"
                @success="showSetupModal = true"
                #default="{ processing }"
            >
                <Button type="submit" :loading="processing">Enable 2FA</Button>
            </Form>
        </Stack>

        <Stack v-else gap="md" align="flex-start">
            <Text size="sm" c="dimmed">
                You will be prompted for a secure, random pin during login,
                which you can retrieve from the TOTP-supported application on
                your phone.
            </Text>
            <Form v-bind="disable.form()" #default="{ processing }">
                <Button color="red" type="submit" :loading="processing">
                    Disable 2FA
                </Button>
            </Form>
            <TwoFactorRecoveryCodes />
        </Stack>

        <TwoFactorSetupModal
            v-model:is-open="showSetupModal"
            :requires-confirmation="requiresConfirmation"
            :two-factor-enabled="twoFactorEnabled"
        />
    </Stack>
</template>

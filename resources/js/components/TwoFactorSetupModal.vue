<script setup lang="ts">
import { Form } from '@inertiajs/vue3';
import {
    ActionIcon,
    Button,
    Center,
    CopyButton,
    Divider,
    Group,
    Loader,
    Modal,
    PinInput,
    Stack,
    Text,
    TextInput,
    ThemeIcon,
    Tooltip,
} from '@mantine-vue/core';
import { IconCheck, IconCopy, IconScan } from '@tabler/icons-vue';
import { computed, ref, watch } from 'vue';
import AlertError from '@/components/AlertError.vue';
import InputError from '@/components/InputError.vue';
import { useAppearance } from '@/composables/useAppearance';
import { useTwoFactorAuth } from '@/composables/useTwoFactorAuth';
import { confirm } from '@/routes/two-factor';
import type { TwoFactorConfigContent } from '@/types';

type Props = {
    requiresConfirmation: boolean;
    twoFactorEnabled: boolean;
};

const props = defineProps<Props>();
const isOpen = defineModel<boolean>('isOpen');

const { resolvedAppearance } = useAppearance();
const { qrCodeSvg, manualSetupKey, clearSetupData, fetchSetupData, errors } =
    useTwoFactorAuth();

const showVerificationStep = ref(false);
const code = ref<string>('');

const modalConfig = computed<TwoFactorConfigContent>(() => {
    if (props.twoFactorEnabled) {
        return {
            title: 'Two-factor authentication enabled',
            description:
                'Two-factor authentication is now enabled. Scan the QR code or enter the setup key in your authenticator app.',
            buttonText: 'Close',
        };
    }

    if (showVerificationStep.value) {
        return {
            title: 'Verify authentication code',
            description: 'Enter the 6-digit code from your authenticator app',
            buttonText: 'Continue',
        };
    }

    return {
        title: 'Enable two-factor authentication',
        description:
            'To finish enabling two-factor authentication, scan the QR code or enter the setup key in your authenticator app',
        buttonText: 'Continue',
    };
});

const handleModalNextStep = () => {
    if (props.requiresConfirmation) {
        showVerificationStep.value = true;

        return;
    }

    clearSetupData();
    isOpen.value = false;
};

const resetModalState = () => {
    if (props.twoFactorEnabled) {
        clearSetupData();
    }

    showVerificationStep.value = false;
    code.value = '';
};

watch(
    () => isOpen.value,
    async (open) => {
        if (!open) {
            resetModalState();

            return;
        }

        if (!qrCodeSvg.value) {
            await fetchSetupData();
        }
    },
);
</script>

<template>
    <Modal
        :opened="!!isOpen"
        :with-close-button="true"
        centered
        size="md"
        @close="isOpen = false"
    >
        <Stack align="center" gap="xs" mb="lg" ta="center">
            <ThemeIcon size="xl" radius="xl" variant="light">
                <IconScan :size="24" :stroke="1.5" />
            </ThemeIcon>
            <Text fw="600" size="lg">{{ modalConfig.title }}</Text>
            <Text size="sm" c="dimmed">{{ modalConfig.description }}</Text>
        </Stack>

        <template v-if="!showVerificationStep">
            <AlertError v-if="errors?.length" :errors="errors" />
            <Stack v-else gap="md">
                <Center
                    mih="200"
                    p="md"
                    style="
                        border: 1px solid var(--mantine-color-default-border);
                        border-radius: var(--mantine-radius-md);
                    "
                >
                    <Loader v-if="!qrCodeSvg" />
                    <div
                        v-else
                        style="width: 192px; height: 192px"
                        :style="{
                            filter:
                                resolvedAppearance === 'dark'
                                    ? 'invert(1) brightness(1.5)'
                                    : undefined,
                        }"
                        v-html="qrCodeSvg"
                    />
                </Center>

                <Button fullWidth @click="handleModalNextStep">
                    {{ modalConfig.buttonText }}
                </Button>

                <Divider
                    label="or, enter the code manually"
                    label-position="center"
                />

                <Center v-if="!manualSetupKey">
                    <Loader size="sm" />
                </Center>
                <TextInput v-else :model-value="manualSetupKey" readonly>
                    <template #rightSection>
                        <CopyButton
                            :value="manualSetupKey"
                            #default="{ copied, copy }"
                        >
                            <Tooltip
                                :label="copied ? 'Copied' : 'Copy'"
                                with-arrow
                            >
                                <ActionIcon
                                    :color="copied ? 'teal' : 'gray'"
                                    variant="subtle"
                                    aria-label="Copy setup key"
                                    @click="copy"
                                >
                                    <IconCheck v-if="copied" :size="16" />
                                    <IconCopy v-else :size="16" />
                                </ActionIcon>
                            </Tooltip>
                        </CopyButton>
                    </template>
                </TextInput>
            </Stack>
        </template>

        <Form
            v-else
            v-bind="confirm.form()"
            error-bag="confirmTwoFactorAuthentication"
            reset-on-error
            @finish="code = ''"
            @success="isOpen = false"
            v-slot="{ errors: formErrors, processing }"
        >
            <input type="hidden" name="code" :value="code" />
            <Stack align="center" gap="md">
                <PinInput
                    v-model="code"
                    :length="6"
                    type="number"
                    one-time-code
                    auto-focus
                    :disabled="processing"
                    :error="!!formErrors?.code"
                    aria-label="Authentication code"
                />
                <InputError :message="formErrors?.code" />
                <Group grow w="100%">
                    <Button
                        variant="default"
                        :disabled="processing"
                        @click="showVerificationStep = false"
                    >
                        Back
                    </Button>
                    <Button
                        type="submit"
                        :loading="processing"
                        :disabled="code.length < 6"
                    >
                        Confirm
                    </Button>
                </Group>
            </Stack>
        </Form>
    </Modal>
</template>

<script setup lang="ts">
import { Form } from '@inertiajs/vue3';
import {
    Button,
    Card,
    Collapse,
    Group,
    SimpleGrid,
    Skeleton,
    Stack,
    Text,
} from '@mantine-vue/core';
import { IconEye, IconEyeOff, IconLock, IconRefresh } from '@tabler/icons-vue';
import { nextTick, onMounted, ref, useTemplateRef } from 'vue';
import AlertError from '@/components/AlertError.vue';
import { useTwoFactorAuth } from '@/composables/useTwoFactorAuth';
import { regenerateRecoveryCodes } from '@/routes/two-factor';

const { recoveryCodesList, fetchRecoveryCodes, errors } = useTwoFactorAuth();
const isRecoveryCodesVisible = ref<boolean>(false);
const recoveryCodeSectionRef = useTemplateRef('recoveryCodeSectionRef');

const toggleRecoveryCodesVisibility = async () => {
    if (!isRecoveryCodesVisible.value && !recoveryCodesList.value.length) {
        await fetchRecoveryCodes();
    }

    isRecoveryCodesVisible.value = !isRecoveryCodesVisible.value;

    if (isRecoveryCodesVisible.value) {
        await nextTick();
        recoveryCodeSectionRef.value?.scrollIntoView({ behavior: 'smooth' });
    }
};

onMounted(async () => {
    if (!recoveryCodesList.value.length) {
        await fetchRecoveryCodes();
    }
});
</script>

<template>
    <Card withBorder w="100%" padding="lg">
        <Stack gap="xs">
            <Group gap="xs">
                <IconLock :size="18" :stroke="1.5" />
                <Text fw="600">2FA recovery codes</Text>
            </Group>
            <Text size="sm" c="dimmed">
                Recovery codes let you regain access if you lose your 2FA
                device. Store them in a secure password manager.
            </Text>
        </Stack>

        <Group justify="space-between" mt="md">
            <Button variant="default" @click="toggleRecoveryCodesVisibility">
                <template #leftSection>
                    <component
                        :is="isRecoveryCodesVisible ? IconEyeOff : IconEye"
                        :size="16"
                    />
                </template>
                {{ isRecoveryCodesVisible ? 'Hide' : 'View' }} recovery codes
            </Button>
            <Form
                v-if="isRecoveryCodesVisible && recoveryCodesList.length"
                v-bind="regenerateRecoveryCodes.form()"
                method="post"
                :options="{ preserveScroll: true }"
                @success="fetchRecoveryCodes"
                #default="{ processing }"
            >
                <Button variant="light" type="submit" :loading="processing">
                    <template #leftSection>
                        <IconRefresh :size="16" />
                    </template>
                    Regenerate codes
                </Button>
            </Form>
        </Group>

        <Collapse :expanded="isRecoveryCodesVisible">
            <Stack mt="md" gap="sm">
                <AlertError v-if="errors?.length" :errors="errors" />
                <template v-else>
                    <div ref="recoveryCodeSectionRef">
                        <SimpleGrid
                            :cols="2"
                            spacing="xs"
                            p="md"
                            bg="var(--mantine-color-default-hover)"
                            style="border-radius: var(--mantine-radius-md)"
                        >
                            <template v-if="!recoveryCodesList.length">
                                <Skeleton v-for="n in 8" :key="n" height="16" />
                            </template>
                            <Text
                                v-else
                                v-for="(code, index) in recoveryCodesList"
                                :key="index"
                                ff="monospace"
                                size="sm"
                            >
                                {{ code }}
                            </Text>
                        </SimpleGrid>
                    </div>
                    <Text size="xs" c="dimmed">
                        Each recovery code can be used once to access your
                        account and will be removed after use. If you need more,
                        click <b>Regenerate codes</b> above.
                    </Text>
                </template>
            </Stack>
        </Collapse>
    </Card>
</template>

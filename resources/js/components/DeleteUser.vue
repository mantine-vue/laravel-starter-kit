<script setup lang="ts">
import { Form } from '@inertiajs/vue3';
import {
    Alert,
    Button,
    Group,
    Modal,
    PasswordInput,
    Stack,
    Text,
} from '@mantine-vue/core';
import { ref } from 'vue';
import Heading from '@/components/Heading.vue';
import { destroy } from '@/routes/profile';

const opened = ref(false);
</script>

<template>
    <Stack gap="lg">
        <Heading
            variant="small"
            title="Delete account"
            description="Delete your account and all of its resources"
        />
        <Alert color="red" variant="light" title="Warning">
            <Stack gap="sm" align="flex-start">
                <Text size="sm">
                    Please proceed with caution, this cannot be undone.
                </Text>
                <Button
                    color="red"
                    data-test="delete-user-button"
                    @click="opened = true"
                >
                    Delete account
                </Button>
            </Stack>
        </Alert>

        <Modal
            :opened="opened"
            title="Are you sure you want to delete your account?"
            centered
            @close="opened = false"
        >
            <Form
                v-bind="destroy.form()"
                reset-on-success
                :options="{ preserveScroll: true }"
                v-slot="{ errors, processing, reset, clearErrors }"
            >
                <Stack>
                    <Text size="sm" c="dimmed">
                        Once your account is deleted, all of its resources and
                        data will also be permanently deleted. Please enter your
                        password to confirm you would like to permanently delete
                        your account.
                    </Text>
                    <PasswordInput
                        name="password"
                        label="Password"
                        placeholder="Password"
                        autocomplete="current-password"
                        :error="errors.password"
                        data-autofocus
                    />
                    <Group justify="flex-end">
                        <Button
                            variant="default"
                            @click="
                                () => {
                                    clearErrors();
                                    reset();
                                    opened = false;
                                }
                            "
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            color="red"
                            :loading="processing"
                            data-test="confirm-delete-user-button"
                        >
                            Delete account
                        </Button>
                    </Group>
                </Stack>
            </Form>
        </Modal>
    </Stack>
</template>

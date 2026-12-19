<script setup lang="ts">
import {
    Badge,
    Button,
    Group,
    Modal,
    Stack,
    Text,
    ThemeIcon,
} from '@mantine-vue/core';
import { IconKey, IconTrash } from '@tabler/icons-vue';
import { ref } from 'vue';
import type { Passkey } from '@/types/auth';

const props = defineProps<{
    passkey: Passkey;
}>();

const emit = defineEmits<{
    remove: [id: number, onError: () => void];
}>();

const opened = ref(false);
const isDeleting = ref(false);

const handleDelete = () => {
    isDeleting.value = true;

    emit('remove', props.passkey.id, () => {
        isDeleting.value = false;
    });
};
</script>

<template>
    <Group
        justify="space-between"
        wrap="nowrap"
        p="md"
        style="border-bottom: 1px solid var(--mantine-color-default-border)"
    >
        <Group gap="sm" wrap="nowrap">
            <ThemeIcon variant="light" color="gray" size="lg" radius="md">
                <IconKey :size="18" :stroke="1.5" />
            </ThemeIcon>
            <Stack gap="0">
                <Group gap="xs">
                    <Text size="sm" fw="500">{{ passkey.name }}</Text>
                    <Badge
                        v-if="passkey.authenticator"
                        size="xs"
                        variant="default"
                    >
                        {{ passkey.authenticator }}
                    </Badge>
                </Group>
                <Text size="xs" c="dimmed">
                    Added {{ passkey.created_at_diff }}
                    <template v-if="passkey.last_used_at_diff">
                        / Last used {{ passkey.last_used_at_diff }}
                    </template>
                </Text>
            </Stack>
        </Group>

        <Button variant="subtle" color="red" size="xs" @click="opened = true">
            <template #leftSection>
                <IconTrash :size="14" />
            </template>
            Remove
        </Button>

        <Modal
            :opened="opened"
            title="Remove passkey"
            centered
            @close="opened = false"
        >
            <Text size="sm" c="dimmed">
                Are you sure you want to remove the "{{ passkey.name }}"
                passkey? You will no longer be able to use it to sign in.
            </Text>
            <Group justify="flex-end" mt="lg">
                <Button variant="default" @click="opened = false"
                    >Cancel</Button
                >
                <Button color="red" :loading="isDeleting" @click="handleDelete">
                    Remove passkey
                </Button>
            </Group>
        </Modal>
    </Group>
</template>

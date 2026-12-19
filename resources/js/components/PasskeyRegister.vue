<script setup lang="ts">
import { usePasskeyRegister } from '@laravel/passkeys/vue';
import { Button, Group, Stack, Text, TextInput } from '@mantine-vue/core';
import { ref } from 'vue';

const emit = defineEmits<{
    success: [];
}>();

const getDefaultPasskeyName = () => {
    const ua = navigator.userAgent;

    const browser = [
        { pattern: /Edg|Edge/, name: 'Edge' },
        { pattern: /OPR|Opera|OPiOS/, name: 'Opera' },
        { pattern: /Firefox|FxiOS/, name: 'Firefox' },
        { pattern: /Chrome|CriOS/, name: 'Chrome' },
        { pattern: /Safari/, name: 'Safari' },
    ].find(({ pattern }) => pattern.test(ua))?.name;

    const os = [
        { pattern: /iPhone/, name: 'iPhone' },
        { pattern: /iPad|Macintosh(?=.*Mobile)/, name: 'iPad' },
        { pattern: /Android/, name: 'Android' },
        { pattern: /Mac/, name: 'Mac' },
        { pattern: /Windows/, name: 'Windows' },
    ].find(({ pattern }) => pattern.test(ua))?.name;

    return [browser, os].filter(Boolean).join(' on ') || '';
};

const name = ref(getDefaultPasskeyName());
const showForm = ref(false);

const { register, isLoading, error, isSupported } = usePasskeyRegister({
    onSuccess: () => {
        name.value = '';
        showForm.value = false;
        emit('success');
    },
});

const handleSubmit = async (event: Event) => {
    event.preventDefault();

    if (!name.value.trim()) {
        return;
    }

    await register(name.value);
};

const handleCancel = () => {
    showForm.value = false;
    name.value = '';
};
</script>

<template>
    <Text v-if="!isSupported" size="sm" c="dimmed">
        Passkeys are not supported in this browser.
    </Text>
    <div v-else-if="!showForm">
        <Button variant="default" @click="showForm = true">Add passkey</Button>
    </div>
    <form v-else @submit="handleSubmit">
        <Stack gap="sm">
            <TextInput
                v-model="name"
                label="Passkey name"
                description="A name helps you identify this passkey later."
                placeholder="e.g., MacBook Pro, iPhone"
                :error="error || undefined"
                data-autofocus
                autofocus
            />
            <Group gap="xs">
                <Button
                    type="submit"
                    :loading="isLoading"
                    :disabled="!name.trim()"
                >
                    Register passkey
                </Button>
                <Button type="button" variant="subtle" @click="handleCancel">
                    Cancel
                </Button>
            </Group>
        </Stack>
    </form>
</template>

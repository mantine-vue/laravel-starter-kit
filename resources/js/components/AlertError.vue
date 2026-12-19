<script setup lang="ts">
import { Alert, List } from '@mantine-vue/core';
import { IconAlertCircle } from '@tabler/icons-vue';
import { computed } from 'vue';

type Props = {
    errors: string[];
    title?: string;
};

const props = withDefaults(defineProps<Props>(), {
    title: 'Something went wrong.',
});

const uniqueErrors = computed(() => Array.from(new Set(props.errors)));
</script>

<template>
    <Alert color="red" variant="light" :title="title">
        <template #icon>
            <IconAlertCircle :size="18" />
        </template>
        <List size="sm" spacing="xs">
            <List.Item v-for="(error, index) in uniqueErrors" :key="index">
                {{ error }}
            </List.Item>
        </List>
    </Alert>
</template>

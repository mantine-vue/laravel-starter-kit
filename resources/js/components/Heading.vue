<script setup lang="ts">
import { Stack, Text, Title } from '@mantine-vue/core';

type Props = {
    title: string;
    description?: string;
    variant?: 'default' | 'small';
};

withDefaults(defineProps<Props>(), {
    variant: 'default',
});
</script>

<template>
    <Stack component="header" :gap="2" :mb="variant === 'small' ? 0 : 'lg'">
        <Title v-if="variant === 'default'" :order="2" size="h3">
            {{ title }}
        </Title>
        <Text v-else fw="500">{{ title }}</Text>
        <Text v-if="description" size="sm" c="dimmed">
            {{ description }}
        </Text>
    </Stack>
</template>

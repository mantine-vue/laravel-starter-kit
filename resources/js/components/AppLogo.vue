<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { Group, Text, ThemeIcon } from '@mantine-vue/core';
import AppLogoIcon from '@/components/AppLogoIcon.vue';

const name = usePage().props.name;
</script>

<template>
    <Group gap="xs" wrap="nowrap">
        <ThemeIcon size="lg" radius="md">
            <AppLogoIcon width="20" height="20" />
        </ThemeIcon>
        <Text fw="600" size="sm" truncate>{{ name }}</Text>
    </Group>
</template>

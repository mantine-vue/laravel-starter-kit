<script setup lang="ts">
import { Center, SegmentedControl } from '@mantine-vue/core';
import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-vue';
import { useAppearance } from '@/composables/useAppearance';
import type { Appearance } from '@/types';

const { appearance, updateAppearance } = useAppearance();

const tabs = [
    { value: 'light', icon: IconSun, label: 'Light' },
    { value: 'dark', icon: IconMoon, label: 'Dark' },
    { value: 'system', icon: IconDeviceDesktop, label: 'System' },
] as const;

const iconFor = (value: string | number) =>
    tabs.find((tab) => tab.value === value)?.icon;
</script>

<template>
    <SegmentedControl
        :model-value="appearance"
        :data="tabs.map(({ value, label }) => ({ value, label }))"
        @update:model-value="updateAppearance($event as Appearance)"
    >
        <template #label="{ item }">
            <Center style="gap: 8px">
                <component :is="iconFor(item.value)" :size="16" :stroke="1.5" />
                <span>{{ item.label }}</span>
            </Center>
        </template>
    </SegmentedControl>
</template>

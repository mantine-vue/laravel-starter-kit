<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { Paper, SimpleGrid, Stack } from '@mantine-vue/core';
import PlaceholderPattern from '@/components/PlaceholderPattern.vue';
import { dashboard } from '@/routes';

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Dashboard',
                href: dashboard(),
            },
        ],
    },
});
</script>

<template>
    <Head title="Dashboard" />

    <Stack gap="md" h="100%">
        <SimpleGrid :cols="{ base: 1, md: 3 }" spacing="md">
            <Paper
                v-for="n in 3"
                :key="n"
                withBorder
                radius="lg"
                pos="relative"
                style="aspect-ratio: 16 / 9; overflow: hidden"
            >
                <PlaceholderPattern />
            </Paper>
        </SimpleGrid>
        <Paper
            withBorder
            radius="lg"
            pos="relative"
            mih="60vh"
            style="flex: 1; overflow: hidden"
        >
            <PlaceholderPattern />
        </Paper>
    </Stack>
</template>

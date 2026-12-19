<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { Stack } from '@mantine-vue/core';
import AppearanceTabs from '@/components/AppearanceTabs.vue';
import Heading from '@/components/Heading.vue';
import { edit } from '@/routes/appearance';

defineOptions({
    layout: {
        breadcrumbs: [
            {
                title: 'Appearance settings',
                href: edit(),
            },
        ],
    },
});
</script>

<template>
    <Head title="Appearance settings" />

    <Stack gap="lg">
        <Heading
            variant="small"
            title="Appearance settings"
            description="Update the appearance settings for your account"
        />
        <div>
            <AppearanceTabs />
        </div>
    </Stack>
</template>

<script setup lang="ts">
import {
    Box,
    Center,
    Stack,
    Text,
    ThemeIcon,
    Title,
    UnstyledButton,
    VisuallyHidden,
} from '@mantine-vue/core';
import { Link } from '@/lib/link';
import AppLogoIcon from '@/components/AppLogoIcon.vue';
import { home } from '@/routes';

defineProps<{
    title?: string;
    description?: string;
}>();
</script>

<template>
    <Center mih="100dvh" p="md">
        <Box w="100%" maw="380">
            <Stack align="center" gap="md" mb="xl">
                <UnstyledButton :component="Link" :href="home()">
                    <ThemeIcon size="xl" radius="md">
                        <AppLogoIcon width="24" height="24" />
                    </ThemeIcon>
                    <VisuallyHidden>{{ title }}</VisuallyHidden>
                </UnstyledButton>
                <Stack gap="4" align="center" ta="center">
                    <Title :order="1" size="h3">{{ title }}</Title>
                    <Text size="sm" c="dimmed">{{ description }}</Text>
                </Stack>
            </Stack>
            <slot />
        </Box>
    </Center>
</template>

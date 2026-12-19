<script setup lang="ts">
import {
    Box,
    Center,
    Paper,
    Stack,
    Text,
    ThemeIcon,
    Title,
    UnstyledButton,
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
    <Center mih="100dvh" p="md" bg="var(--mantine-color-default-hover)">
        <Box w="100%" maw="440">
            <Center mb="lg">
                <UnstyledButton :component="Link" :href="home()">
                    <ThemeIcon size="xl" radius="md">
                        <AppLogoIcon width="24" height="24" />
                    </ThemeIcon>
                </UnstyledButton>
            </Center>
            <Paper withBorder shadow="sm" radius="lg" p="xl">
                <Stack gap="4" align="center" ta="center" mb="lg">
                    <Title :order="1" size="h3">{{ title }}</Title>
                    <Text size="sm" c="dimmed">{{ description }}</Text>
                </Stack>
                <slot />
            </Paper>
        </Box>
    </Center>
</template>

<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import {
    Anchor,
    Box,
    Center,
    Group,
    SimpleGrid,
    Stack,
    Text,
    Title,
} from '@mantine-vue/core';
import { Link } from '@/lib/link';
import AppLogoIcon from '@/components/AppLogoIcon.vue';
import { home } from '@/routes';

const name = usePage().props.name;

defineProps<{
    title?: string;
    description?: string;
}>();
</script>

<template>
    <SimpleGrid :cols="{ base: 1, lg: 2 }" spacing="0" mih="100dvh">
        <Box visible-from="lg" bg="dark.8" c="white" p="xl">
            <Anchor
                :component="Link"
                :href="home()"
                c="white"
                underline="never"
            >
                <Group gap="sm">
                    <AppLogoIcon width="32" height="32" />
                    <Text fw="500" size="lg">{{ name }}</Text>
                </Group>
            </Anchor>
        </Box>
        <Center p="md">
            <Box w="100%" maw="350">
                <Stack gap="4" align="center" ta="center" mb="lg">
                    <Title v-if="title" :order="1" size="h3">{{ title }}</Title>
                    <Text v-if="description" size="sm" c="dimmed">
                        {{ description }}
                    </Text>
                </Stack>
                <slot />
            </Box>
        </Center>
    </SimpleGrid>
</template>

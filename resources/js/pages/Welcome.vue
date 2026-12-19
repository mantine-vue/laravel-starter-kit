<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import {
    Anchor,
    Box,
    Button,
    Container,
    Group,
    List,
    Paper,
    SimpleGrid,
    Stack,
    Text,
    ThemeIcon,
    Title,
} from '@mantine-vue/core';
import { IconArrowUpRight, IconPoint } from '@tabler/icons-vue';
import { Link } from '@/lib/link';
import AppLogoIcon from '@/components/AppLogoIcon.vue';
import { dashboard, login } from '@/routes';
/* @chisel-registration */
import { register } from '@/routes';
/* @end-chisel-registration */

const resources = [
    {
        label: 'Read the',
        title: 'Documentation',
        href: 'https://laravel.com/docs',
    },
    {
        label: 'Watch video tutorials at',
        title: 'Laracasts',
        href: 'https://laracasts.com',
    },
    {
        label: 'Browse the components of',
        title: 'Mantine Vue',
        href: 'https://mantine-vue.dev',
    },
];
</script>

<template>
    <Head title="Welcome" />

    <Box mih="100dvh" py="lg">
        <Container size="lg">
            <Group component="nav" justify="flex-end" gap="xs" mb="xl">
                <Button
                    v-if="$page.props.auth.user"
                    :component="Link"
                    :href="dashboard()"
                    variant="default"
                >
                    Dashboard
                </Button>
                <template v-else>
                    <Button
                        :component="Link"
                        :href="login()"
                        variant="subtle"
                        color="gray"
                    >
                        Log in
                    </Button>
                    <!-- @chisel-registration -->
                    <Button
                        :component="Link"
                        :href="register()"
                        variant="default"
                    >
                        Register
                    </Button>
                    <!-- @end-chisel-registration -->
                </template>
            </Group>

            <Paper withBorder radius="lg" shadow="sm" style="overflow: hidden">
                <SimpleGrid :cols="{ base: 1, md: 2 }" spacing="0">
                    <Stack p="xl" gap="lg" justify="center">
                        <Stack gap="xs">
                            <Title :order="1" size="h3"
                                >Let's get started</Title
                            >
                            <Text c="dimmed" size="sm">
                                Laravel has an incredibly rich ecosystem, and
                                this kit pairs it with Mantine Vue components.
                                We suggest starting with the following.
                            </Text>
                        </Stack>

                        <List spacing="sm" size="sm" center>
                            <List.Item
                                v-for="resource in resources"
                                :key="resource.href"
                            >
                                <template #icon>
                                    <ThemeIcon
                                        size="sm"
                                        radius="xl"
                                        variant="default"
                                    >
                                        <IconPoint :size="12" />
                                    </ThemeIcon>
                                </template>
                                {{ resource.label }}
                                <Anchor
                                    :href="resource.href"
                                    target="_blank"
                                    fw="500"
                                    inherit
                                >
                                    {{ resource.title }}
                                    <IconArrowUpRight
                                        :size="12"
                                        style="vertical-align: middle"
                                    />
                                </Anchor>
                            </List.Item>
                        </List>

                        <div>
                            <Button
                                component="a"
                                href="https://cloud.laravel.com"
                                target="_blank"
                            >
                                Deploy now
                            </Button>
                        </div>
                    </Stack>

                    <Box
                        p="xl"
                        c="red.6"
                        bg="light-dark(var(--mantine-color-red-0), var(--mantine-color-dark-6))"
                        style="
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            min-height: 320px;
                        "
                    >
                        <AppLogoIcon style="width: 45%; max-width: 220px" />
                    </Box>
                </SimpleGrid>
            </Paper>
        </Container>
    </Box>
</template>

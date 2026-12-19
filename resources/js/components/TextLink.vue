<script setup lang="ts">
import type { LinkComponentBaseProps, Method } from '@inertiajs/core';
import { Link } from '@/lib/link';
import { Anchor } from '@mantine-vue/core';

type Props = {
    href: LinkComponentBaseProps['href'];
    tabindex?: number;
    method?: Method;
    as?: string;
};

defineProps<Props>();
</script>

<template>
    <Anchor
        :component="Link"
        :href="href"
        :tabindex="tabindex"
        :method="method"
        :as="as"
        inherit
        underline="always"
    >
        <slot />
    </Anchor>
</template>

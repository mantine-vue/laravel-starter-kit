import type { InertiaLinkProps } from '@inertiajs/vue3';
import { Link as InertiaLink } from '@inertiajs/vue3';
import type { DefineComponent } from 'vue';

/**
 * Inertia's `Link`, typed so it can be passed to the `component` prop of
 * Mantine Vue's polymorphic components (Button, Anchor, NavLink, Menu.Item…):
 *
 *     <Button :component="Link" :href="dashboard()">Dashboard</Button>
 */
export const Link = InertiaLink as unknown as DefineComponent<
    Partial<
        Pick<
            InertiaLinkProps,
            | 'href'
            | 'method'
            | 'as'
            | 'data'
            | 'prefetch'
            | 'preserveScroll'
            | 'replace'
        >
    >
>;

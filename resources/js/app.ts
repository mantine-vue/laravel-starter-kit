import '@mantine-vue/core/styles.css';
import '@mantine-vue/notifications/styles.css';
import '../css/app.css';
import { createInertiaApp } from '@inertiajs/vue3';
import { MantineProvider } from '@mantine-vue/core';
import { Notifications } from '@mantine-vue/notifications';
import { createApp, h } from 'vue';
import {
    getInitialAppearance,
    toColorScheme,
} from '@/composables/useAppearance';
import AppLayout from '@/layouts/AppLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SettingsLayout from '@/layouts/settings/Layout.vue';
import { initializeFlashToast } from '@/lib/flashToast';
import { theme } from '@/theme';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'Welcome':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    setup({ el, App, props, plugin }) {
        if (!el) {
            return;
        }

        createApp({
            render: () =>
                h(
                    MantineProvider,
                    {
                        theme,
                        defaultColorScheme: toColorScheme(
                            getInitialAppearance(),
                        ),
                    },
                    () => [h(Notifications), h(App, props)],
                ),
        })
            .use(plugin)
            .mount(el);
    },
    progress: {
        color: 'var(--mantine-primary-color-filled)',
    },
});

initializeFlashToast();

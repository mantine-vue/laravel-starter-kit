import { router } from '@inertiajs/vue3';
import { notifications } from '@mantine-vue/notifications';
import type { FlashToast } from '@/types/ui';

const colors: Record<FlashToast['type'], string> = {
    success: 'teal',
    info: 'blue',
    warning: 'yellow',
    error: 'red',
};

export function initializeFlashToast(): void {
    router.on('flash', (event) => {
        const flash = (event as CustomEvent).detail?.flash;
        const data = flash?.toast as FlashToast | undefined;

        if (!data) {
            return;
        }

        notifications.show({
            message: data.message,
            color: colors[data.type],
            withBorder: true,
        });
    });
}

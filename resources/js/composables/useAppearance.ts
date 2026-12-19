import type { MantineColorScheme } from '@mantine-vue/core';
import {
    useComputedColorScheme,
    useMantineColorScheme,
} from '@mantine-vue/core';
import type { ComputedRef } from 'vue';
import { computed } from 'vue';
import type { Appearance, ResolvedAppearance } from '@/types';

export type { Appearance, ResolvedAppearance };

export type UseAppearanceReturn = {
    appearance: ComputedRef<Appearance>;
    resolvedAppearance: ComputedRef<ResolvedAppearance>;
    updateAppearance: (value: Appearance) => void;
};

const isAppearance = (value: unknown): value is Appearance =>
    value === 'light' || value === 'dark' || value === 'system';

const readCookie = (name: string): string | null => {
    if (typeof document === 'undefined') {
        return null;
    }

    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith(`${name}=`));

    return match ? decodeURIComponent(match.split('=')[1]) : null;
};

const setCookie = (name: string, value: string, days = 365) => {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;

    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

/**
 * The appearance saved in local storage, falling back to the cookie the
 * server uses to render the right color scheme on the first paint.
 */
export function getInitialAppearance(): Appearance {
    if (typeof window === 'undefined') {
        return 'system';
    }

    const stored =
        localStorage.getItem('appearance') ?? readCookie('appearance');

    return isAppearance(stored) ? stored : 'system';
}

/**
 * Laravel calls the OS preference "system"; Mantine calls it "auto".
 */
export function toColorScheme(appearance: Appearance): MantineColorScheme {
    return appearance === 'system' ? 'auto' : appearance;
}

export function useAppearance(): UseAppearanceReturn {
    const { colorScheme, setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('light');

    const appearance = computed<Appearance>(() =>
        colorScheme.value === 'auto' ? 'system' : colorScheme.value,
    );

    const resolvedAppearance = computed<ResolvedAppearance>(
        () => computedColorScheme.value,
    );

    function updateAppearance(value: Appearance) {
        localStorage.setItem('appearance', value);
        setCookie('appearance', value);
        setColorScheme(toColorScheme(value));
    }

    return {
        appearance,
        resolvedAppearance,
        updateAppearance,
    };
}

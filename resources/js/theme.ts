import type { MantineThemeOverride } from '@mantine-vue/core';

/**
 * Mantine Vue theme override. Every component in the starter kit reads from
 * this object, so changing colors, radius or fonts here restyles the app.
 *
 * @see https://mantine-vue.dev/theming/theme-object
 */
export const theme: MantineThemeOverride = {
    // Near-black buttons in light mode, raised gray buttons in dark mode.
    primaryColor: 'dark',
    primaryShade: { light: 8, dark: 4 },
    defaultRadius: 'md',
    cursorType: 'pointer',
    fontFamily:
        "'Instrument Sans', ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'",
    headings: {
        fontFamily: "'Instrument Sans', ui-sans-serif, system-ui, sans-serif",
        fontWeight: '600',
    },
};

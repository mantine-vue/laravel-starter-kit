<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-mantine-color-scheme="{{ ($appearance ?? 'system') === 'dark' ? 'dark' : 'light' }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Resolve "system" before the first paint so Mantine's color scheme does not flash --}}
        <script>
            (function() {
                const appearance = localStorage.getItem('appearance') || '{{ $appearance ?? "system" }}';
                const dark = appearance === 'dark' ||
                    (appearance === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

                document.documentElement.setAttribute('data-mantine-color-scheme', dark ? 'dark' : 'light');
            })();
        </script>

        <style>
            html[data-mantine-color-scheme="light"] {
                background-color: #ffffff;
            }

            html[data-mantine-color-scheme="dark"] {
                background-color: #242424;
            }
        </style>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @vite(['resources/js/app.ts', "resources/js/pages/{$page['component']}.vue"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Laravel') }}</title>
        </x-inertia::head>
    </head>
    <body>
        <x-inertia::app />
    </body>
</html>

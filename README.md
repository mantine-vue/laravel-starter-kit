# Mantine Vue Laravel starter kit

A [Laravel](https://laravel.com) starter kit with a [Vue 3](https://vuejs.org/) frontend built on
[Inertia](https://inertiajs.com) and [Mantine Vue](https://mantine-vue.dev/). It mirrors Laravel's
official [Vue starter kit](https://github.com/laravel/vue-starter-kit), with every shadcn-vue and
Tailwind component rebuilt with Mantine Vue.

## Features

- Login, registration, password reset, email verification and password confirmation, through
  [Laravel Fortify](https://laravel.com/docs/fortify)
- Two-factor authentication with recovery codes, and passkeys
- Profile, security (password, two-factor, passkeys) and appearance settings
- An `AppShell` sidebar layout, or a header layout, plus simple, card and split auth layouts
- Light, dark and system color schemes, stored in `localStorage` and a cookie so the first paint
  matches
- Flash toasts through `@mantine-vue/notifications`
- Typed routes and form actions from [Wayfinder](https://github.com/laravel/wayfinder)
- [PostCSS](https://postcss.org/) with
  [postcss-preset-mantine](https://mantine.dev/styles/postcss-preset), and
  [Tabler icons](https://tabler.io/icons)

## Getting started

You need PHP 8.3 or later, Composer and Node.js 22 or later.

```sh
composer run setup
php artisan db:seed
composer run dev
```

`composer run setup` installs the PHP and npm dependencies, creates `.env`, migrates the SQLite
database and builds the assets. `composer run dev` starts the app, a queue worker and Vite.

The seeder creates `test@example.com` with the password `password`.

## Where things live

- `resources/js/app.ts` – the Inertia entry point. It wraps each page in `MantineProvider` and
  picks its layout by page name.
- `resources/js/theme.ts` – the Mantine theme
- `resources/js/pages` – pages; `resources/js/layouts` and `resources/js/components` – the app shell
- `resources/js/lib/link.ts` – Inertia's `Link`, typed for Mantine's `component` prop:
  `<Button :component="Link" :href="dashboard()">`
- `resources/views/app.blade.php` – the root view, which applies the saved color scheme before the
  page renders

## npm scripts

- `dev` – start the Vite development server
- `build` – build the production assets
- `types:check` – check types with `vue-tsc`
- `check` / `check:fix` – lint and check formatting with Vite Plus, or fix them

Run the PHP tests with `php artisan test`.

## License

MIT, like the Laravel Vue starter kit it's based on.

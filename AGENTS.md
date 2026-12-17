# Agent instructions

## Always required

- Use Bun for dependency installation and package scripts.
- Treat the development proxy as access to an external PlaceOS system. Use a local backend or mock mode unless the user explicitly requests live access.
- Read project names, targets, dependencies, and versions from the workspace configuration. Do not rely on copied lists or version numbers in documentation.
- Commit changes only when the user explicitly asks. Use the current working branch unless the task names another branch.
- Use `feat/*`, `fix/*`, `perf/*`, or `refactor/*` for branch names
- Don't add dependencies unless absolutely required and Angular doesn't provide the feature.
- Browser support: the main flows of `booking-panel` and `control` must work on Chrome 86. Do not use JavaScript or DOM APIs that need a later version in these apps or in the libraries they import, unless you add a feature check. Example: use `list[list.length - 1]`, not `list.at(-1)`. The `tsconfig.app.json` of each of these apps sets `lib` to ES2021, so the build rejects newer JavaScript APIs. The build does not reject newer DOM or CSS features. All other apps follow their `.browserslistrc` or the Angular defaults.
- List only people accountable for the change as commit authors or co-authors. Model names may appear only in the commit body, never in `Co-authored-by` trailers.

## Read when relevant

- [Source changes](docs/source-changes.md): Read before changing source code, Angular templates, styles, or tests.
- [Shared controls](docs/controls.md): Read before adding form fields, selects, dialogs, menus, tooltips, toasts or other controls. Do not add Angular Material.
- [Local development](docs/local-development.md): Read before serving an application or changing the development proxy.
- [Application settings](docs/settings/README.md): Read before changing runtime settings or a settings schema.
- [Mobile builds](docs/mobile-builds.md): Read before changing or running a Capacitor workflow.
- [Release workflow](docs/release-workflow.md): Read before creating a pull request or changing release and deployment configuration.
- [Remote setup](docs/remote-setup.md): Read before changing the remote setup flow, the device bootstrap screens, or the RemoteSetup driver interface.
- [Remote debugging](docs/remote-debug.md): Read before changing log capture, the debug console history, or the RemoteDebug driver interface.
- [Signage plugin thumbnails](docs/signage-plugin-thumbnails.md): Read before changing the signage plugin thumbnail protocol.
- [Teams and Microsoft 365 app](docs/teams-app.md): Read before changing the Teams app package or the Teams host sign-in.
- [Payments](docs/payments.md): Read before changing the payment driver interface, the checkout flow or the payment pages.

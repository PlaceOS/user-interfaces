# Mobile Builds

This repository supports Capacitor-based Android and iOS builds for:

- `workplace`
- `booking-panel`
- `control`
- `stagehand`

Native projects are generated on demand into `.capacitor/<app>/` and are not committed.
Native launcher icons and splash assets are also regenerated on demand from each app's source icon during sync/build flows.

## Prerequisites

- Node.js 20
- Bun
- `bun install`
- Android Studio and Android SDK for Android builds
- Xcode for iOS builds
- macOS for any iOS sync, open, or build workflow

## Bundle IDs

| App | Bundle ID |
| --- | --- |
| `workplace` | `com.placeos.workplace` |
| `booking-panel` | `com.placeos.booking.panel` |
| `control` | `com.placeos.control` |
| `stagehand` | `com.placeos.stagehand` |

## Commands

Sync Android native project:

```bash
nx run workplace:"mobile:sync:android"
nx run booking-panel:"mobile:sync:android"
nx run control:"mobile:sync:android"
nx run stagehand:"mobile:sync:android"
```

Sync iOS native project:

```bash
nx run workplace:"mobile:sync:ios"
nx run booking-panel:"mobile:sync:ios"
nx run control:"mobile:sync:ios"
nx run stagehand:"mobile:sync:ios"
```

Open native IDE project:

```bash
nx run workplace:"mobile:open:android"
nx run workplace:"mobile:open:ios"
```

Build unsigned native artifacts:

```bash
nx run workplace:"mobile:build:android"
nx run workplace:"mobile:build:ios"
```

Clear app data for a fresh run (Android wipes app storage on the connected
device/emulator; iOS uninstalls the app from the booted simulator):

```bash
nx run workplace:"mobile:clear:android"
nx run workplace:"mobile:clear:ios"
```

## Generated Output

Generated native workspaces:

- `.capacitor/workplace/`
- `.capacitor/booking-panel/`
- `.capacitor/control/`
- `.capacitor/stagehand/`

Android debug APK output:

- `.capacitor/<app>/android/app/build/outputs/apk/debug/app-debug.apk`
- copied to `.capacitor/<app>/artifacts/<app>-android-debug.apk`

iOS simulator app output:

- `.capacitor/<app>/ios/build/Build/Products/Debug-iphonesimulator/*.app`
- zipped to `.capacitor/<app>/artifacts/<app>-ios-simulator.zip`

## CI Artifacts

GitHub Actions workflow: `.github/workflows/mobile.yml`

CI builds the mobile applications for these events:

- A push to an `rc/**` branch that changes a mobile application builds all mobile applications.
- A `mobile/v<version>` tag, for example `mobile/v2611.1`, builds all mobile applications.
- A `mobile/<app>/v<version>` tag, for example `mobile/control/v2611.1`, builds only that application.
- The commit of a mobile tag must be on `develop` or on a `hotfix/*` branch. Mobile tags do not release web applications, and web release tags do not build mobile applications.
- A manual run builds all mobile applications.

`tools/capacitor/apps.json` lists the mobile applications.

Artifacts uploaded by CI:

- `<app>-android-debug`
- `<app>-ios-simulator`

## Notes

- Native folders are generated from `tools/capacitor/apps.json`
- An application that uses the camera sets `camera_usage` in `tools/capacitor/apps.json`. This text is the reason that iOS shows when it asks for the camera. The setting also adds the Android camera permission. Stagehand uses the camera to scan room QR codes
- An application that shows alert notifications sets `notifications` to `true` in `tools/capacitor/apps.json`. This adds the `@capacitor/local-notifications` plugin to the native project, because the web view does not have the browser Notification API. `PushNotificationService` in `libs/common` uses the plugin when the native project has it. Notifications show only while the app runs. iOS stops the app soon after it goes to the background. Stagehand uses notifications for alerts
- Stagehand live alerts need a user sign in (OAuth or Intune). The MQTT broker accepts only user tokens, so a native app that signs in with an API key from the managed configuration does not get live alerts. Alerts then shows that live alerts are not connected. Room control pages still sign in with the API key
- The iOS `Info.plist` sets `ITSAppUsesNonExemptEncryption` to `false`. The apps use only the standard encryption of the OS (HTTPS), thus App Store Connect does not ask the export compliance question for each build. If an app adds its own encryption, change this setting
- Native assets are generated from the app `favicon.svg`, rendered to a 1024px PNG in `.capacitor/<app>/resources/`
- Do not commit `.capacitor/`
- Mobile web builds use the app `mobile` build configuration, which disables Angular service workers for native packaging

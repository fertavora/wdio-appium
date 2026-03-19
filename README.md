# Mobile Testing with WebdriverIO and Appium

A learning project for Android mobile test automation using WebdriverIO and Appium.

## Stack

| Tool | Purpose |
|------|---------|
| [WebdriverIO v9](https://webdriver.io/) | Test runner and browser/device automation framework |
| [Appium](https://appium.io/) | Mobile automation server |
| [UiAutomator2](https://github.com/appium/appium-uiautomator2-driver) | Android automation driver |
| [Mocha](https://mochajs.org/) | Test framework |
| TypeScript | Language |
| Yarn | Package manager |

## Project Structure

```
test/specs/       # Test spec files
wdio.conf.ts      # WebdriverIO + Appium configuration
start.sh          # Script: boot emulator, run tests, shut down
tsconfig.json     # TypeScript configuration
package.json      # Scripts and dependencies
```

## Configuration

Key settings in `wdio.conf.ts`:

| Setting | Value |
|---------|-------|
| Appium port | `4723` |
| Device | Android emulator (`emulator-5554`) |
| App package | `com.google.android.calculator` |
| Automation | UiAutomator2 |
| `noReset` | `true` — app state is preserved between runs |
| Appium log | `./appium.log` |

## Prerequisites

1. **Node.js** and **Yarn** installed
2. **Android SDK** with an AVD named `Pixel_9` configured
3. **Appium** installed globally:
   ```bash
   npm install -g appium
   ```
4. **UiAutomator2 driver** installed:
   ```bash
   appium driver install uiautomator2
   ```

## Running Tests

### Option 1 — Full flow (recommended)

Boots the emulator automatically, runs all tests, then shuts the emulator down:

```bash
npm run test:android
# or directly
bash start.sh
```

### Option 2 — Direct run

Requires the emulator to already be running and Appium server started manually:

```bash
yarn test
```

## Test Coverage

Tests are in `test/specs/calculator.spec.ts` and target the Google Calculator app:

| Test | Operation | Expected |
|------|-----------|----------|
| Addition | 2 + 3 | 5 |
| Subtraction | 9 - 4 | 5 |
| Multiplication | 6 × 7 | 42 |

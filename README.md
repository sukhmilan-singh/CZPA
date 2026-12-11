# CZPA: Academic CGPA & Cutoff Tracker

A 100% offline, retro 8-bit styled academic tracker. CZPA tells you where you stand in every course, how many marks you can still afford to lose, which grade you are heading for, and what your SGPA and CGPA will be, all calculated on your device with no internet and no account.

It is a React 19 web app packaged as a native Android app with Capacitor.

> **Status:** v1.0.0. Debug APK available under the repository's Releases.

---

## Why CZPA exists

During a semester, most students only find out how they are doing when the final grade is announced. CZPA answers the questions that matter *while there is still time to act*:

- How many marks have I already lost in this course?
- Is my target grade still reachable, and how much buffer do I have left?
- What do I need to score in the remaining exams to hit a particular grade?
- If the cutoffs this year are tougher or easier than last year, what happens to my grade and my CGPA?

## Features

### Dashboard (Home)
- Semester GPA (SGPA) and cumulative CGPA, combining your past credits and CGPA with the current semester.
- Comparison against your target CGPA.
- Course status summary showing how many courses are **SAFE**, **TIGHT**, or **COMPROMISED**.
- Animated pixel-style count-up numbers.

### Courses
- Add, edit, and remove courses (code, name, credits, target marks).
- A set of preloaded sample courses with previous-year grade cutoffs (CML1001, MTL1001, ELL1000, CMP1000, COL1000).
- Per-course colour coding.

### Course detail and loss-margin tracking
- Break a course into assessment components (quizzes, minors, labs, finals, and so on) with a weightage and max marks each.
- Mark components as evaluated and enter marks obtained.
- **Loss margin**: tracks marks obtained, marks evaluated, marks lost, marks pending, the maximum still achievable, and the remaining buffer against your target.
- **Status** per course:
  - `SAFE`: buffer is more than 5 marks
  - `TIGHT`: buffer is between 0 and 5 marks
  - `COMPROMISED`: target is no longer reachable
- **Attendance-based components**: attendance converts to marks through configurable thresholds (default: 12+ classes = 100%, 10+ = 80%, 8+ = 60%, below that = 0%).
- **Required marks calculator**: works out what you need in a pending component to reach a target grade.
- **Finals simulation**: simulates performance in pending exams to preview your resulting grade.

### Performance prediction
For pending assessments, CZPA predicts your performance from the exams you have already completed in that course:
- **Historical average** (default): uses your actual performance rate so far.
- **Conservative**: subtracts 5 percentage points.
- **Optimistic**: adds 5 percentage points.
- If nothing has been evaluated yet, an 80% baseline is assumed.

### Cutoff prediction
- Grade cutoffs start from the previous year's values.
- Shift all cutoffs with a difficulty slider: **Very Hard (-6), Hard (-3), Normal (0), Easy (+3), Very Easy (+6)**.
- See the resulting grade and projected SGPA immediately.
- Reset cutoffs per course at any time.

### First-launch setup wizard
A guided 4-step setup: enroll courses, set targets, enter marks already received, and start.
Existing installs with saved courses skip it automatically. Re-run it any time from **Settings > Reset & Run Setup**.

### Settings and data
- Sound effects on/off and a low/medium/high sound level.
- Navigation sounds on/off.
- Vibration/haptics: off, subtle, or normal.
- Prediction mode and CGPA targets.
- **Export / Import** a full JSON backup of your courses, components, cutoffs, difficulty settings, and preferences. Export uses the native Android share sheet.
- Reset everything.

### Native Android behaviour
- Hardware back button handled properly: closes the top-most dialog first, then steps back through screens (About returns to Settings, Detail returns to where you came from, other tabs return to Home), and on Home requires a double-press to exit.
- Haptic feedback through Capacitor Haptics.
- No network permission required. All data lives on the device.

### Retro 8-bit UI
- Pixel fonts (Press Start 2P, Silkscreen) with JetBrains Mono for numbers.
- Dark warm palette, pixel-card styling, stepped animations (kept under 200 ms), and respect for `prefers-reduced-motion`.
- Synthesized sound effects generated in-app (no audio files shipped).

---

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Fonts | `@fontsource` Press Start 2P, Silkscreen, JetBrains Mono (bundled, so no CDN) |
| Native shell | Capacitor (`app`, `filesystem`, `haptics`, `share` plugins) |
| Storage | Browser `localStorage`, versioned keys with automatic migration from older versions |
| Package id | `com.czpa.tracker` |

The project was originally scaffolded in Google AI Studio and then extended for offline Android use.

## Project structure

```
CZPA/
├── public/                  # icon.svg, web manifest
├── src/
│   ├── App.tsx              # app shell, state, tab navigation
│   ├── main.tsx             # entry point, font imports
│   ├── index.css            # theme tokens, pixel components, animations
│   ├── components/          # screens and UI (Dashboard, CourseDetail,
│   │                        #   CourseManager, CutoffPrediction, Settings,
│   │                        #   About, SetupWizard, dialogs, nav bar)
│   ├── hooks/               # useBackNavigation, useCountUp, useMountTransition
│   ├── context/             # ModalBackContext (modal stack for back button)
│   ├── data/                # storage.ts, preloadedCourses.ts, appInfo.ts
│   ├── types/               # shared TypeScript types
│   └── utils/               # calculations.ts (all the maths), sound.ts
├── capacitor.config.ts      # Capacitor config
├── vite.config.ts
└── package.json
```

All grade and margin logic lives in `src/utils/calculations.ts` and is independent of the UI.

## How the calculations work

- **Weighted score** of a component = `(marksObtained / maxMarks) x weightage`.
- **Marks lost** = evaluated weightage - weighted marks obtained.
- **Max achievable** = `100 - marks lost`.
- **Remaining buffer** = `max achievable - target marks`.
- **Projected marks** = marks obtained so far + projected marks from pending components (using the selected prediction mode).
- **Grade** is the highest grade whose cutoff the marks reach; **SGPA** is the credit-weighted average of grade points; **CGPA** combines SGPA with your past credits and past CGPA.
- Default grade points: A = 10, A- = 9, B = 8, B- = 7, C = 6, D = 4, F = 0 (some courses define extra grades such as C- = 5).

---

## Running locally (web)

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build          # production build into dist/
npm run build:android  # build, then sync into the Android project
npm run lint           # type-check (tsc --noEmit)
```

## Android APK packaging (Capacitor)

CZPA uses `@capacitor/core`, `@capacitor/app`, `@capacitor/filesystem`, `@capacitor/share`, and `@capacitor/haptics` for hardware back-button navigation, native file writing, the Android share dialog, and haptics, without requiring internet permissions.

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Build the web bundle**
   ```bash
   npm run build
   ```
3. **Add the Android platform** (one-time)
   ```bash
   npx cap add android
   ```
4. **Sync web build and plugins**
   ```bash
   npx cap sync
   ```
   Shortcut: `npm run build:android` builds and syncs in one step.
5. **Open in Android Studio**
   ```bash
   npx cap open android
   ```
6. **Generate the APK**
   In Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

The resulting `.apk` runs 100% locally with persistent on-device storage and zero network calls.

### Recommended one-time Android edit: lock text size

Android's system "Font size" setting scales WebView text, which can break the fixed pixel-font layouts. After `npx cap add android`, open `android/app/src/main/java/com/czpa/tracker/MainActivity.java` and replace it with:

```java
package com.czpa.tracker;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
  @Override
  public void onStart() {
    super.onStart();
    if (getBridge() != null && getBridge().getWebView() != null) {
      getBridge().getWebView().getSettings().setTextZoom(100);
    }
  }
}
```

(Keep the `package` line that Capacitor generated if it differs.)

### App icon

Open `android/` in Android Studio, right-click `app > res`, choose **New > Image Asset**, pick `public/icon.svg` as the foreground and `#161312` as the background colour, then rebuild.

## Installing the APK

Download `app-debug.apk` from the repository's **Releases** page and open it on your Android phone. You may need to allow "Install unknown apps" for your browser or file manager. This is a debug build intended for personal use and testing.

## First launch

On a fresh install CZPA opens the 4-step setup. To see it again on a phone that already has data, use **Settings > Reset & Run Setup** or clear the app's storage in Android settings.

## Privacy

CZPA makes no network requests. Everything you enter is stored locally on your device and leaves it only when you export a backup yourself. The only links that need internet are the optional developer links on the About screen, which open in your browser.

## Author

Built by **Sukhmilan Singh**.

- GitHub: [sukhmilan-singh](https://github.com/sukhmilan-singh)
- LinkedIn: [sukhmilansingh](https://www.linkedin.com/in/sukhmilansingh/)

## License

Source files carry Apache-2.0 SPDX headers. Add a `LICENSE` file if you want to formalise the licence for the repository.

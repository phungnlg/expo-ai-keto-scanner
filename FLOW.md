# FLOW - regenerating screenshots, demo gif, and flow diagram

Internal notes for reproducing the assets in `screenshots/`. Not referenced by the README.

## 1. Boot the simulator

```bash
xcrun simctl boot "iPhone 17"        # ignore "already booted"
open -a Simulator
```

## 2. Install + run the app (demo seed on)

`EXPO_PUBLIC_SEED_DEMO=1` pre-populates 4 sample meals on first launch so the
Today dashboard and History list render with content (green/amber/red badges).
The flag is inert in normal builds - the production tree stays clean.

```bash
npm install
EXPO_PUBLIC_SEED_DEMO=1 npx expo run:ios --device "iPhone 17"
```

The app stays in mock AI mode (no API key), so the Scan screen and capture flow
work offline.

## 3. Capture the 5 PNGs

Navigate the app, then for each screen:

```bash
xcrun simctl io booted screenshot screenshots/01-onboarding.png   # fresh launch (see reset below)
xcrun simctl io booted screenshot screenshots/02-today.png        # Today tab (macro ring + totals)
xcrun simctl io booted screenshot screenshots/03-scan.png         # Scan tab (camera / capture UI)
xcrun simctl io booted screenshot screenshots/04-history.png      # History tab (meals + badges)
xcrun simctl io booted screenshot screenshots/05-paywall.png      # Paywall modal
```

### Reset AsyncStorage to see Onboarding again

Onboarding only shows when `keto/v1` is absent. Wipe app data by reinstalling:

```bash
# bundle id is com.phungnlg.ketoscanner
xcrun simctl uninstall booted com.phungnlg.ketoscanner
# then re-run WITHOUT the seed flag so the store is empty and onboarding shows:
npx expo run:ios --device "iPhone 17"
```

(Or relaunch with the seed flag off; the seeder only fires when storage is empty,
so onboarding appears on a clean install.)

## 4. demo.gif

Record a short walkthrough, then convert with ffmpeg (palette method, small file):

```bash
xcrun simctl io booted recordVideo --codec h264 screenshots/demo.mov   # Ctrl-C after ~7s
ffmpeg -y -i screenshots/demo.mov -vf "fps=12,scale=320:-1:flags=lanczos,palettegen" /tmp/pal.png
ffmpeg -y -i screenshots/demo.mov -i /tmp/pal.png -lavfi "fps=12,scale=320:-1:flags=lanczos[x];[x][1:v]paletteuse" screenshots/demo.gif
rm screenshots/demo.mov
```

If `recordVideo` hits the simulator's single-recorder lock or a backgrounding
glitch, fall back to a slideshow gif built from the 5 PNGs:

```bash
ffmpeg -y -framerate 1 -pattern_type glob -i 'screenshots/0*.png' \
  -vf "scale=320:-1:flags=lanczos,palettegen" /tmp/pal.png
ffmpeg -y -framerate 1 -pattern_type glob -i 'screenshots/0*.png' -i /tmp/pal.png \
  -lavfi "scale=320:-1:flags=lanczos[x];[x][1:v]paletteuse" -loop 0 screenshots/demo.gif
```

## 5. flow-diagram.png

```bash
mmdc -i flow.mmd -o screenshots/flow-diagram.png -b white -w 1400
```

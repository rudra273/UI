# Orbital Wake

A short offline 3D arcade campaign for Android. Pilot a ship through three planetary orbits, fight interceptors, protect a relay, escort a freighter, and return to the home station. Each completed objective is a checkpoint. Finishing missions one and three increases shield capacity for subsequent flights.

## Play

Install `builds/orbital-wake.apk` on an ARM64 Android device. With a connected test device, run `adb install -r builds/orbital-wake.apk`. Open **Orbital Wake**, then choose **Launch mission**.

In landscape, drag the left stick to steer, hold **Fire** to shoot, and hold **Boost** to accelerate. The ship cruises automatically. Follow the amber diamond and its range indicator. An arrow at the edge of the screen points toward objectives outside your view. During combat the marker tracks the nearest hostile. Approach the docking marker to land at a station.

On desktop, steer with WASD, arrow keys, or a right-button drag. Use Space or left click to fire, Shift to boost, C to slow down, and Escape to pause.

## Run from source

Open `project.godot` with the standard edition of **Godot 4.5.1** and run the main scene. Android uses the OpenGL Compatibility renderer. Desktop uses the Mobile renderer. Textures are included. The optional planet texture generator in `world/art/generate.py` requires Python and Pillow.

## Android builds

Install the matching Godot export templates, configure the Android SDK and JDK in Godot's editor settings, then run the following from the project directory.

```sh
mkdir -p builds
touch builds/.gdignore
godot --headless --editor --import
godot --headless --export-debug Android builds/orbital-wake.apk
godot --headless --install-android-build-template --export-release "Android Bundle" builds/orbital-wake.aab
```

The Android preset creates an installable APK signed for local testing. The Android Bundle preset produces an unsigned release bundle. For a store build, configure your upload keystore in the bundle preset and enable package signing, or sign the release bundle with your upload key. Build outputs and keystores are excluded from Git.

## Campaign checks

```sh
godot --headless --editor --import
godot --headless --fixed-fps 60 --script res://tests/campaign_smoke.gd
```

The regression uses an isolated temporary save. It checks flight, failure and retry, checkpoint recovery after relaunch, pause, settings, all five missions, shield upgrades, and the ending. Mission definitions are in `game/campaign.gd`.

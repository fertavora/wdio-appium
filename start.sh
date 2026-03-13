#!/bin/bash

set -e

echo "▶ Starting emulator Pixel_9..."
emulator -avd Pixel_9 -no-snapshot-load &
EMULATOR_PID=$!

echo "⏳ Waiting for emulator to boot..."
adb wait-for-device

# Wait until boot is fully complete (not just ADB connection)
until adb shell getprop sys.boot_completed 2>/dev/null | grep -q "1"; do
  sleep 2
done

echo "✅ Emulator ready"

echo "▶ Running tests..."
yarn test

# Shut down emulator after tests finish
echo "▶ Shutting down emulator..."
adb emu kill
wait $EMULATOR_PID 2>/dev/null

echo "✅ Done"
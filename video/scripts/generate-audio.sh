#!/bin/bash

# Audio Generation Script for LinkedInChurnAd
# Generates synthetic sound effects using SoX (Sound eXchange)

OUTPUT_DIR="../public/audio"
mkdir -p "$OUTPUT_DIR"

echo "Generating audio files for LinkedInChurnAd..."

# 1. Ambient Drone - Low frequency hum with subtle modulation (mono)
echo "Creating ambient-drone.mp3..."
sox -n -c 1 "$OUTPUT_DIR/ambient-drone.mp3" \
  synth 20 sine 60 \
  synth 20 sine 90 mix \
  fade h 2 20 2 \
  tremolo 0.5 20 \
  gain -15

# 2. Whoosh - Fast frequency sweep for transitions
echo "Creating whoosh.mp3..."
sox -n -c 1 "$OUTPUT_DIR/whoosh.mp3" \
  synth 0.4 sine 100-2000 \
  fade q 0.05 0.4 0.2 \
  gain -8

# 3. Pop - Short percussive click for UI elements
echo "Creating pop.mp3..."
sox -n -c 1 "$OUTPUT_DIR/pop.mp3" \
  synth 0.1 sine 800 \
  fade q 0.005 0.1 0.06 \
  gain -10

# 4. Glitch - Digital distortion sound
echo "Creating glitch.mp3..."
sox -n -c 1 "$OUTPUT_DIR/glitch.mp3" \
  synth 0.3 square 150 \
  tremolo 50 80 \
  fade q 0.02 0.3 0.1 \
  gain -12

# 5. Swoosh - Gentle sweep for line draws
echo "Creating swoosh.mp3..."
sox -n -c 1 "$OUTPUT_DIR/swoosh.mp3" \
  synth 0.25 sine 400-1200 \
  fade l 0.02 0.25 0.15 \
  gain -12

# 6. Click - Crisp button press sound
echo "Creating click.mp3..."
sox -n -c 1 "$OUTPUT_DIR/click.mp3" \
  synth 0.06 sine 1000 \
  fade q 0.002 0.06 0.04 \
  gain -8

# 7. Chime - Positive success sound (multi-tone)
echo "Creating chime.mp3..."
sox -n -c 1 "/tmp/chime1.wav" synth 0.6 sine 880 fade q 0.01 0.6 0.3
sox -n -c 1 "/tmp/chime2.wav" synth 0.5 sine 1320 fade q 0.01 0.5 0.25
sox -n -c 1 "/tmp/chime3.wav" synth 0.4 sine 1760 fade q 0.01 0.4 0.2
sox -m "/tmp/chime1.wav" "/tmp/chime2.wav" "/tmp/chime3.wav" "$OUTPUT_DIR/chime.mp3" gain -10
rm -f /tmp/chime1.wav /tmp/chime2.wav /tmp/chime3.wav

echo ""
echo "Audio generation complete!"
echo "Files created in $OUTPUT_DIR:"
ls -lah "$OUTPUT_DIR"

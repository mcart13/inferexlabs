# "The $100K Leak" Video Ad Design

## Overview

A 45-second video advertisement for Inferex Labs targeting CTOs/CIOs on LinkedIn and YouTube. The video visualizes the pain of manual operational work draining money, then shows the transformation when AI automation takes over.

**Concept:** Abstract data visualization with morphing counters and metrics. Manual work numbers climb (chaos), then transform into automated pipeline metrics (order).

## Specifications

| Property   | Value                                       |
| ---------- | ------------------------------------------- |
| Duration   | 45 seconds (1350 frames)                    |
| Frame rate | 30 fps                                      |
| Dimensions | 1920×1080 (16:9 landscape)                  |
| Audio      | Music-driven (atmospheric electronic/synth) |
| Text       | Key phrases overlaid at strategic moments   |

## Narrative Structure

**Pacing: Quick Hook (5-25-15)**

| Section        | Duration | Frames   | Purpose                          |
| -------------- | -------- | -------- | -------------------------------- |
| Hook           | 5s       | 0-150    | Attention grab with big number   |
| Problem        | 12s      | 150-510  | Metrics climbing, chaos building |
| Transformation | 13s      | 510-900  | Flip to automation, relief       |
| CTA            | 15s      | 900-1350 | Brand reveal, call to action     |

---

## Scene Breakdown

### Scene 1: Hook (0-5s)

**Visual:** Black screen. A single large number fades in center-screen:

```
$127,000
```

Rendered in Instrument Serif, cream-colored, 200px+. Below it, smaller mono text:

```
wasted on manual work this year
```

**Motion:**

- Dollar amount has subtle "counting up" flicker on last 3 digits
- Slight camera drift/parallax for depth

**Text overlay:** None — the number IS the text

**Audio:** Low ambient drone begins, unsettling tone

---

### Scene 2: Problem (5-17s)

**Visual:** The $127,000 shrinks and drifts to upper-left corner, becoming a persistent "damage counter" that continues ticking up.

Screen fills with floating metrics and micro-visualizations:

- Scattered data points: small numbers, percentages, chart fragments at different depths
- Manual task indicators: `INVOICE #4,271`, `MANUAL ENTRY`, `PENDING REVIEW`, `COPY → PASTE`
- Time stamps: `02:34:17` counting up (time wasted)
- Error flashes: occasional red flickers — `MISMATCH`, `RETRY`, `DUPLICATE`

Elements start sparse, then multiply and accelerate. By second 15, visual chaos representing operational debt.

**Motion:**

- Slow drift → accelerating swarm
- Elements have slight rotation and scale variance
- Depth-of-field blur on background layers
- Corner counter climbs: $127,000 → $127,450 → $127,900...

**Text overlay** (at ~10s):

```
Every manual process is a leak.
```

Center-screen mono text, holds 2 seconds, fades out.

**Audio:** Tension building — layered synth pads, subtle dissonant tones stacking

---

### Scene 3: Transformation (17-30s)

**Visual:** At peak chaos, everything freezes for half a second. Then:

**The Flip:** All scattered elements rapidly converge toward center — like a black hole pulling debris. As they collapse:

- Red error indicators flip to amber/green checkmarks
- Chaotic numbers re-organize into clean, aligned rows
- Swirling mess compresses into unified pipeline visualization

Pipeline pulses with amber energy flowing left to right:

```
RECEIVED → EXTRACTED → VALIDATED → SYNCED
```

**The Counter Flip:** Damage counter stops climbing, flickers, then label changes:

```
$127,943 wasted  →  $127,943 saved
```

Color shifts from cream to amber. Subtle glow effect.

**Motion:**

- Implosion/convergence: 1.5 seconds
- Pipeline assembly: 2 seconds
- Steady-state flow with data packets: remaining time
- Spring physics on convergence

**Text overlay** (at ~25s):

```
What if it processed itself?
```

Center-screen, holds 2 seconds.

**Audio:** Tension releases — drone resolves to cleaner synth tone. Subtle "whoosh" on convergence.

---

### Scene 4: CTA (30-45s)

**Visual:** Pipeline shrinks to upper portion, continues pulsing. Lower two-thirds opens for brand reveal.

**Sequence:**

1. **Logo** (30-35s): "INFEREX LABS" fades in center. Large serif typography. Amber underline draws left to right.

2. **Tagline** (35-38s): Below logo:

   ```
   AI that moves the needle.
   ```

   Smaller mono font, cream colored.

3. **CTA** (38-45s): Primary call-to-action:
   ```
   Free 15-min AI Teardown
   ```
   Larger, amber colored. Below it:
   ```
   inferexlabs.com
   ```
   Subtle animated arrow draws attention to URL.

**Motion:**

- Elegant fade sequences with slight Y-axis rise
- Background pipeline continues flowing
- Final 2 seconds hold steady (screenshot-able)

**Audio:** Music resolves to clean final note. Sustained tone through hold.

---

## Technical Specifications

### Color Palette

| Token         | HSL         | Hex     | Usage                   |
| ------------- | ----------- | ------- | ----------------------- |
| background    | 0 0% 2%     | #050505 | Base black              |
| cream         | 40 30% 92%  | #EDE8DF | Primary text            |
| amber         | 45 100% 50% | #FFBF00 | Accent, positive states |
| muted         | 0 0% 55%    | #8C8C8C | Secondary text          |
| error-red     | 0 72% 51%   | #D93636 | Error flashes           |
| success-green | 142 76% 36% | #16A34A | Checkmarks              |

### Typography

| Purpose           | Font             | Weight          |
| ----------------- | ---------------- | --------------- |
| Headlines/numbers | Instrument Serif | Regular         |
| Labels/mono text  | JetBrains Mono   | Regular, Medium |
| Body text         | DM Sans          | Regular, Light  |

### Project Structure

```
video/
├── src/
│   ├── Root.tsx              # Composition registration
│   ├── Video.tsx             # Main composition (sequences all scenes)
│   ├── scenes/
│   │   ├── Hook.tsx          # Scene 1: $127,000 reveal
│   │   ├── Problem.tsx       # Scene 2: Chaos building
│   │   ├── Transformation.tsx # Scene 3: The flip
│   │   └── CTA.tsx           # Scene 4: Brand + call-to-action
│   ├── components/
│   │   ├── Counter.tsx       # Animated dollar counter
│   │   ├── FloatingMetric.tsx # Individual chaos element
│   │   ├── Pipeline.tsx      # Unified flow visualization
│   │   └── TextReveal.tsx    # Animated text overlays
│   └── lib/
│       ├── colors.ts         # Brand color constants
│       ├── fonts.ts          # Font loading
│       └── animations.ts     # Shared easing/spring configs
├── public/
│   └── fonts/                # Local font files
└── remotion.config.ts
```

---

## Key Animation Patterns

### Counter Animation

- Use `interpolate()` for smooth number transitions
- Format with `Intl.NumberFormat` for commas
- Slight overshoot on final values (spring)

### Floating Elements (Problem Scene)

- Randomized starting positions, velocities, rotations
- Use `noise` or seeded random for reproducibility
- Layer elements at different z-depths with blur

### Convergence (Transformation)

- All elements lerp toward center point
- Stagger the convergence slightly by element
- Scale down as elements approach center
- Cross-fade to pipeline visualization

### Text Reveals

- Fade in with Y-offset (rise into place)
- Hold for readability (minimum 2 seconds)
- Fade out with slight Y-offset (sink away)

---

## Audio Notes

- Source: Royalty-free atmospheric electronic track
- Key moments for sync:
  - 0s: Drone begins
  - 5s: Subtle build starts
  - 17s: Tension peak
  - 18s: Release/resolution
  - 30s: Final resolve to sustained tone
- Consider: Artlist, Epidemic Sound, or commission custom

---

## Success Criteria

1. Stops scroll in first 3 seconds (hook lands)
2. Works completely on mute (text carries narrative)
3. Brand recognition at end (logo + tagline memorable)
4. Clear CTA (viewers know next step)
5. Matches Inferex Labs website aesthetic exactly

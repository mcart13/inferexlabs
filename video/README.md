# Inferex Labs Video Ads

Remotion video compositions for Inferex Labs marketing campaigns.

## Quick Start

```bash
# Install dependencies
npm install

# Preview in Remotion Studio
npm run dev
 # or: npm run remotion:studio

# Render videos
npm run render:linkedin-churn    # Churn Prediction Blueprint ad
npm run render:linkedin-ad       # Alias for churn ad render
npm run build:linkedin           # Original LinkedIn ad
npm run render:churn-spreadsheet-1x1
npm run render:churn-spreadsheet-4x5
npm run render:churn-hours-1x1
npm run render:churn-hours-4x5
npm run render:churn-60days-1x1
npm run render:churn-60days-4x5
```

## Compositions

### LinkedInChurnAd (15s, 1080x1080)

B2B SaaS Churn Prediction Blueprint promotional ad.

**Scene breakdown:**

- **0-3s Hook:** "Your churn health score is probably wrong." (unstable gauge animation)
- **3-7s Pain:** Scattered tool tiles, "Signals across 5 tools", "Teams waste hours"
- **7-12s Promise:** Churn Risk Model card with CRM + Playbook outputs
- **12-15s CTA:** Blueprint document card, download button

**Render:**

```bash
npm run render:linkedin-churn    # out/linkedin-churn-ad.mp4
npm run still:linkedin-churn     # out/linkedin-churn-ad-thumb.png
npm run stlinkedin-thumb         # alias for still render
```

### LinkedInAd (15s, 1080x1080)

Original "100 hours" productivity ad with counter animation.

**Render:**

```bash
npm run build:linkedin           # out/linkedin-ad.mp4
```

### ChurnBlueprint Ads (15s, 1:1 + 4:5)

Three TOF cuts that map 1:1 to landing pages:

- Spreadsheet hook -> `/churn-blueprint-spreadsheet`
- Hours hook -> `/churn-blueprint-hours`
- 60+ days hook -> `/churn-blueprint-60days`

**Render:**

```bash
npm run render:churn-spreadsheet-1x1  # out/churn-blueprint-spreadsheet-1x1.mp4
npm run render:churn-spreadsheet-4x5  # out/churn-blueprint-spreadsheet-4x5.mp4
npm run render:churn-hours-1x1        # out/churn-blueprint-hours-1x1.mp4
npm run render:churn-hours-4x5        # out/churn-blueprint-hours-4x5.mp4
npm run render:churn-60days-1x1       # out/churn-blueprint-60days-1x1.mp4
npm run render:churn-60days-4x5       # out/churn-blueprint-60days-4x5.mp4
```

## Project Structure

```
video/
├── src/
│   ├── Root.tsx                    # Composition registry
│   ├── compositions/
│   │   └── LinkedInChurnAd/        # Churn prediction ad
│   │       └── scenes/             # Hook, Pain, Promise, CTA scenes
│   │   └── ChurnBlueprintAds/      # TOF blueprint ad cuts
│   ├── components/                 # Shared video components
│   ├── schemas/                    # Zod schemas for visual editing
│   ├── lib/
│   │   ├── colors.ts               # Brand color tokens
│   │   ├── fonts.ts                # Google Fonts loaders
│   │   └── animations.ts           # Spring configs & timing
│   └── brand/
│       └── brand.ts                # Brand configuration
├── public/
│   └── brand/                      # Logo assets for videos
└── out/                            # Rendered outputs
```

## Visual Editing

Props can be edited visually in Remotion Studio:

1. Run `npm run dev`
2. Select composition
3. Press `Cmd+J` to open props panel
4. Adjust values and see live preview

## Brand Assets

Brand tokens are defined in:

- `src/lib/colors.ts` - Color palette
- `src/lib/fonts.ts` - Typography (Instrument Serif, JetBrains Mono, DM Sans)
- `src/brand/brand.ts` - Full brand configuration

Logo files are in `public/brand/`.

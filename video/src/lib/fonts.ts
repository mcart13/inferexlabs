import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";

// Load fonts with specific weights
const instrumentSerif = loadInstrumentSerif("normal", {
  weights: ["400"],
  subsets: ["latin"]
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500"],
  subsets: ["latin"]
});

const dmSans = loadDMSans("normal", {
  weights: ["300", "400"],
  subsets: ["latin"]
});

export const fonts = {
  serif: instrumentSerif.fontFamily,
  mono: jetBrainsMono.fontFamily,
  sans: dmSans.fontFamily
} as const;

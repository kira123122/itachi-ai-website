export interface ShowcaseItem {
  id: string;
  order: number;
  title: string;
  category: 'Cockpit' | 'Eye';
  imageSrc: string;
  imageAlt: string;
  aspectRatio: '16:9' | '4:3';
  headline: string;
  description: string;
  verifiedSpecs: string[];
  accentTag: string;
}

/**
 * SHOWCASE MEDIA GALLERY CONFIGURATION
 * ------------------------------------
 * Ordered exactly as supplied:
 * 1. Normal Cockpit
 * 2. Normal Eye
 * 3. Sharingan Cockpit
 * 4. Sharingan Floating Eye
 */
export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'normal-cockpit',
    order: 1,
    title: 'Cockpit Showcase',
    category: 'Cockpit',
    imageSrc: '/showcase/normal-cockpit.jpg',
    imageAlt: 'ITACHI AI Normal Cockpit showing Voice Assistant, Processor Cores, System Status, Storage, Today alerts, and Accounts panels',
    aspectRatio: '16:9',
    headline: 'Normal Cockpit — Spatial HUD & Live Telemetry',
    description:
      'Translucent blue-ice spatial cockpit displaying Voice Assistant state, 8-thread Processor Core activity, System Status, Storage drives, Today alerts, and connected Accounts around the central Eye.',
    verifiedSpecs: ['Ctrl+Alt+H toggle', 'Voice & System HUD', 'Today & Accounts panels'],
    accentTag: '01 · NORMAL COCKPIT',
  },
  {
    id: 'normal-eye',
    order: 2,
    title: 'Eye Showcase',
    category: 'Eye',
    imageSrc: '/showcase/normal-eye.jpg',
    imageAlt: 'ITACHI AI Normal Eye rendered as a glowing blue mechanical iris on the Windows desktop',
    aspectRatio: '16:9',
    headline: 'Normal Eye — Mechanical Aperture Presence',
    description:
      'Hardware-accelerated Direct3D/Direct2D floating mechanical iris in its standard cool-cyan state, providing subtle ambient desktop presence and live state feedback.',
    verifiedSpecs: ['Direct3D / Direct2D', 'Standard Oculus mode', 'Ambient & Listening states'],
    accentTag: '02 · NORMAL EYE',
  },
  {
    id: 'sharingan-cockpit',
    order: 3,
    title: 'Sharingan Cockpit',
    category: 'Cockpit',
    imageSrc: '/showcase/sharingan-cockpit.jpg',
    imageAlt: 'ITACHI AI Sharingan Cockpit with crimson HUD panels and central Mangekyo Sharingan eye',
    aspectRatio: '16:9',
    headline: 'Sharingan Cockpit — Crimson HUD Mode',
    description:
      'Crimson Sharingan cockpit state pairing the rotating Mangekyō-inspired central iris with crimson telemetry panels, Storage/Today alerts, and bottom quick-control bar.',
    verifiedSpecs: ['Sharingan HUD toggle', 'Crimson telemetry panels', 'Synchronized sound cues'],
    accentTag: '03 · SHARINGAN COCKPIT',
  },
  {
    id: 'sharingan-eye',
    order: 4,
    title: 'Sharingan Floating Eye',
    category: 'Eye',
    imageSrc: '/showcase/sharingan-eye.jpg',
    imageAlt: 'ITACHI AI Sharingan Floating Eye glowing crimson over the Windows desktop',
    aspectRatio: '16:9',
    headline: 'Sharingan Eye — Floating Crimson Presence',
    description:
      'Floating crimson Sharingan eye mode featuring layered rotating rings, deep-focus orbital arcs, and automatic privacy hide during screen recording.',
    verifiedSpecs: ['eye.sharingan mode', 'Orbital crimson rings', 'Auto-hide on capture'],
    accentTag: '04 · SHARINGAN EYE',
  },
];

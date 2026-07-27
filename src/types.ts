export type ThemeId =
  | 'day'
  | 'sunset'
  | 'night'
  | 'rain'
  | 'storm'
  | 'snow'
  | 'forest'
  | 'jungle'
  | 'sand'
  | 'tunnel'
  | 'sea'
  | 'cyberpunk'
  | 'autumn'
  | 'aurora'
  | 'volcano'
  | 'cherry'
  | 'canyon'
  | 'twilight'
  | 'glacier'
  | 'oasis'
  | 'sci_fi';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  skyColor: number;
  fogColor: number;
  sunColor: number;
  sunPos: [number, number, number];
  groundColor: number;
  asphaltColor1: number;
  asphaltColor2: number;
  stripeColor: number;
  wallColorA: number;
  wallColorB: number;
  deepWaterColor: number;
  shallowWaterColor: number;
}

export type CarColorId =
  | 'blue'
  | 'pink'
  | 'green'
  | 'orange'
  | 'gold'
  | 'purple'
  | 'crimson'
  | 'mint'
  | 'white'
  | 'carbon'
  | 'lemon'
  | 'ruby'
  | 'cyan'
  | 'bronze'
  | 'midnight'
  | 'emerald'
  | 'copper'
  | 'lavender'
  | 'titanium'
  | 'sunset_orange'
  | 'neon_yellow';

export interface CarColorConfig {
  id: CarColorId;
  name: string;
  hex: number;
  tailwindClass: string;
}

export type CarFinishId = 'glossy' | 'metallic' | 'matte' | 'chrome' | 'pearl';

export interface CarFinishConfig {
  id: CarFinishId;
  name: string;
  metalness: number;
  roughness: number;
}

export type GameState = 'menu' | 'playing' | 'crashed' | 'outoffuel';

export interface HighScore {
  score: number;
  date: string;
  carColor: string;
  theme: string;
}

export interface Obstacle {
  dist: number;
  lane: number;
  mesh: any; // THREE.Group
  hit: boolean;
  shoutText?: string;
  driverGroup?: any;
  driverArm?: any;
  speechBubble?: any;
}

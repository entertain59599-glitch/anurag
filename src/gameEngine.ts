import * as THREE from 'three';
import { ThemeId, ThemeConfig, CarColorId, CarColorConfig, CarFinishId, CarFinishConfig, Obstacle, HighScore } from './types';
import { SynthAudio } from './audio';

// --- THEME & CAR CONSTANTS ---
export const CAR_COLORS: Record<CarColorId, CarColorConfig> = {
  blue: { id: 'blue', name: 'Electric Blue', hex: 0x00c2ff, tailwindClass: 'bg-cyan-400' },
  pink: { id: 'pink', name: 'Cyber Pink', hex: 0xff2a85, tailwindClass: 'bg-pink-500' },
  green: { id: 'green', name: 'Acid Green', hex: 0x10f391, tailwindClass: 'bg-emerald-400' },
  orange: { id: 'orange', name: 'Sunset Pulse', hex: 0xff5a00, tailwindClass: 'bg-orange-500' },
  gold: { id: 'gold', name: 'Chrome Gold', hex: 0xffd700, tailwindClass: 'bg-yellow-400' },
  purple: { id: 'purple', name: 'Plasma Purple', hex: 0x9d00ff, tailwindClass: 'bg-purple-600' },
  crimson: { id: 'crimson', name: 'Crimson Flare', hex: 0xe60026, tailwindClass: 'bg-red-600' },
  mint: { id: 'mint', name: 'Mint Blizzard', hex: 0x10f3db, tailwindClass: 'bg-teal-400' },
  white: { id: 'white', name: 'Alpine Pearl', hex: 0xffffff, tailwindClass: 'bg-slate-100' },
  carbon: { id: 'carbon', name: 'Stealth Carbon', hex: 0x22252a, tailwindClass: 'bg-zinc-800' },
  lemon: { id: 'lemon', name: 'Volt Yellow', hex: 0xe5ff00, tailwindClass: 'bg-yellow-300' },
  ruby: { id: 'ruby', name: 'Imperial Ruby', hex: 0xd90429, tailwindClass: 'bg-rose-600' },
  cyan: { id: 'cyan', name: 'Hyper Cyan', hex: 0x00f5d4, tailwindClass: 'bg-cyan-300' },
  bronze: { id: 'bronze', name: 'Liquid Bronze', hex: 0xcd7f32, tailwindClass: 'bg-amber-700' },
  midnight: { id: 'midnight', name: 'Midnight Navy', hex: 0x0a192f, tailwindClass: 'bg-indigo-950' },
  emerald: { id: 'emerald', name: 'Cyber Emerald', hex: 0x06d6a0, tailwindClass: 'bg-emerald-500' },
  copper: { id: 'copper', name: 'Metallic Copper', hex: 0xe07a5f, tailwindClass: 'bg-orange-600' },
  lavender: { id: 'lavender', name: 'Vapor Lavender', hex: 0xbe95c4, tailwindClass: 'bg-purple-300' },
  titanium: { id: 'titanium', name: 'Gunmetal Titanium', hex: 0x4a4e69, tailwindClass: 'bg-slate-600' },
  sunset_orange: { id: 'sunset_orange', name: 'Searing Orange', hex: 0xff5400, tailwindClass: 'bg-orange-500' },
  neon_yellow: { id: 'neon_yellow', name: 'Hyper Lime', hex: 0xccff00, tailwindClass: 'bg-lime-400' }
};

export const CAR_FINISHES: Record<CarFinishId, CarFinishConfig> = {
  glossy: { id: 'glossy', name: 'High-Gloss Lacquer', metalness: 0.15, roughness: 0.1 },
  metallic: { id: 'metallic', name: 'Anodized Metallic', metalness: 0.85, roughness: 0.25 },
  matte: { id: 'matte', name: 'Stealth Matte', metalness: 0.0, roughness: 0.85 },
  chrome: { id: 'chrome', name: 'Liquid Chrome', metalness: 1.0, roughness: 0.01 },
  pearl: { id: 'pearl', name: 'Iridescent Pearl', metalness: 0.5, roughness: 0.15 }
};

export const THEME_CYCLE_SEQUENCE: ThemeId[] = [
  'day',
  'sea',
  'forest',
  'jungle',
  'sunset',
  'night',
  'tunnel',
  'rain',
  'storm',
  'snow',
  'sand',
  'cyberpunk',
  'autumn',
  'aurora',
  'volcano',
  'cherry',
  'canyon',
  'twilight',
  'glacier',
  'oasis',
  'sci_fi'
];

export const THEMES: Record<ThemeId, ThemeConfig> = {
  day: {
    id: 'day',
    name: 'Shallow Bridge',
    skyColor: 0x9fd3ea,
    fogColor: 0x9fd3ea,
    sunColor: 0xffea55, // Rich glowing warm sunny yellow directional light
    sunPos: [-60, 120, 40],
    groundColor: 0x387a2b,
    asphaltColor1: 0x2b2f36,
    asphaltColor2: 0x33383f,
    stripeColor: 0xf2d94e,
    wallColorA: 0xd6455c,
    wallColorB: 0xf3f3f3,
    deepWaterColor: 0x073b52,
    shallowWaterColor: 0x2aa7c4
  },
  sunset: {
    id: 'sunset',
    name: 'Neon Sunset',
    skyColor: 0x3c2445,
    fogColor: 0x3c2445,
    sunColor: 0xff7a00,
    sunPos: [-80, 50, -20],
    groundColor: 0x231238,
    asphaltColor1: 0x1c1021,
    asphaltColor2: 0x221528,
    stripeColor: 0x00f0ff,
    wallColorA: 0xff0055,
    wallColorB: 0x00f0ff,
    deepWaterColor: 0x15011f,
    shallowWaterColor: 0x440b54
  },
  sea: {
    id: 'sea',
    name: 'Golden Gate',
    skyColor: 0x8ec1da,
    fogColor: 0x8ec1da,
    sunColor: 0xfffcfa,
    sunPos: [80, 100, 30],
    groundColor: 0x327838, // Lush scenic coastal grass green
    asphaltColor1: 0x1f232b,
    asphaltColor2: 0x252a33,
    stripeColor: 0xffd13b, // Golden Gate amber/yellow highway markings
    wallColorA: 0xC0362C,  // International Orange
    wallColorB: 0xffffff,  // White
    deepWaterColor: 0x012c40,
    shallowWaterColor: 0x00a8cc
  },
  night: {
    id: 'night',
    name: 'Midnight Ride',
    skyColor: 0x060810,
    fogColor: 0x060810,
    sunColor: 0x223366,
    sunPos: [30, 100, 50],
    groundColor: 0x0c1824,
    asphaltColor1: 0x0a0c10,
    asphaltColor2: 0x0e1115,
    stripeColor: 0xff2a85,
    wallColorA: 0x1a1a1a,
    wallColorB: 0x00f0ff,
    deepWaterColor: 0x010204,
    shallowWaterColor: 0x081525
  },
  rain: {
    id: 'rain',
    name: 'Rainy Coast',
    skyColor: 0x222a35,
    fogColor: 0x222a35,
    sunColor: 0x4f6175,
    sunPos: [-60, 80, 40],
    groundColor: 0x1e3a1d,
    asphaltColor1: 0x131518,
    asphaltColor2: 0x181c20,
    stripeColor: 0xd6b31c,
    wallColorA: 0x8a2333,
    wallColorB: 0x9c9c9c,
    deepWaterColor: 0x09141c,
    shallowWaterColor: 0x142b38
  },
  storm: {
    id: 'storm',
    name: 'Thunder Storm',
    skyColor: 0x0a0a14,
    fogColor: 0x0a0a14,
    sunColor: 0x5a7fa8,
    sunPos: [30, 100, 50],
    groundColor: 0x162c18,
    asphaltColor1: 0x090a0d,
    asphaltColor2: 0x0d0f13,
    stripeColor: 0x00d0ff,
    wallColorA: 0x222222,
    wallColorB: 0xe0e0e0,
    deepWaterColor: 0x02050a,
    shallowWaterColor: 0x0b1724
  },
  snow: {
    id: 'snow',
    name: 'Snow Fall',
    skyColor: 0xafbecc,
    fogColor: 0xafbecc,
    sunColor: 0xffffff,
    sunPos: [-30, 80, 50],
    groundColor: 0xedf4f8,
    asphaltColor1: 0x2e333b,
    asphaltColor2: 0x333942,
    stripeColor: 0xff8800,
    wallColorA: 0x1d4d6e,
    wallColorB: 0xffffff,
    deepWaterColor: 0x1d3647,
    shallowWaterColor: 0x3e6a87
  },
  forest: {
    id: 'forest',
    name: 'Pine Forest',
    skyColor: 0x2a3d2c,
    fogColor: 0x2a3d2c,
    sunColor: 0xfff0dd,
    sunPos: [-50, 90, 30],
    groundColor: 0x183816,
    asphaltColor1: 0x181c17,
    asphaltColor2: 0x1d221c,
    stripeColor: 0xffcc00,
    wallColorA: 0x503a27,
    wallColorB: 0x2a3d2c,
    deepWaterColor: 0x09100a,
    shallowWaterColor: 0x152919
  },
  jungle: {
    id: 'jungle',
    name: 'Dense Jungle',
    skyColor: 0x0f1c0f,
    fogColor: 0x0f1c0f,
    sunColor: 0x5ce64a,
    sunPos: [10, 85, 20],
    groundColor: 0x123d11,
    asphaltColor1: 0x0d120d,
    asphaltColor2: 0x111611,
    stripeColor: 0x00ff88,
    wallColorA: 0x1a3317,
    wallColorB: 0x0b140a,
    deepWaterColor: 0x030704,
    shallowWaterColor: 0x08170c
  },
  sand: {
    id: 'sand',
    name: 'Sand Storm',
    skyColor: 0xbfa07a,
    fogColor: 0xbfa07a,
    sunColor: 0xffdfb3,
    sunPos: [-20, 60, 40],
    groundColor: 0xc99c65,
    asphaltColor1: 0x26221c,
    asphaltColor2: 0x2a2620,
    stripeColor: 0xff6200,
    wallColorA: 0x4f361c,
    wallColorB: 0xd9b891,
    deepWaterColor: 0x211710,
    shallowWaterColor: 0x3d2b1e
  },
  tunnel: {
    id: 'tunnel',
    name: 'Tunnel Night',
    skyColor: 0x020204,
    fogColor: 0x020204,
    sunColor: 0x1d1e2c,
    sunPos: [0, 100, 0],
    groundColor: 0x151720,
    asphaltColor1: 0x131418,
    asphaltColor2: 0x16171c,
    stripeColor: 0xffcc00,
    wallColorA: 0x333333,
    wallColorB: 0x0f0f0f,
    deepWaterColor: 0x010103,
    shallowWaterColor: 0x06060c
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyber Neon City',
    skyColor: 0x1a0826,
    fogColor: 0x1a0826,
    sunColor: 0xff00cc,
    sunPos: [-70, 60, -30],
    groundColor: 0x150a2e,
    asphaltColor1: 0x120a1f,
    asphaltColor2: 0x180d28,
    stripeColor: 0x00f0ff,
    wallColorA: 0xff007f,
    wallColorB: 0x00f0ff,
    deepWaterColor: 0x0d021a,
    shallowWaterColor: 0x3d0066
  },
  autumn: {
    id: 'autumn',
    name: 'Maple Valley',
    skyColor: 0xd47a3c,
    fogColor: 0xd47a3c,
    sunColor: 0xffb84d,
    sunPos: [-80, 70, 20],
    groundColor: 0x803511,
    asphaltColor1: 0x241d18,
    asphaltColor2: 0x2e251f,
    stripeColor: 0xffd13b,
    wallColorA: 0xa83812,
    wallColorB: 0xf3f3f3,
    deepWaterColor: 0x1f1008,
    shallowWaterColor: 0x6e3d1b
  },
  aurora: {
    id: 'aurora',
    name: 'Aurora Borealis',
    skyColor: 0x031821,
    fogColor: 0x073238,
    sunColor: 0x00f5a0,
    sunPos: [20, 110, 40],
    groundColor: 0x0b3330,
    asphaltColor1: 0x091216,
    asphaltColor2: 0x0f1b20,
    stripeColor: 0x00ffcc,
    wallColorA: 0x00d2ff,
    wallColorB: 0x00ffaa,
    deepWaterColor: 0x01131c,
    shallowWaterColor: 0x005266
  },
  volcano: {
    id: 'volcano',
    name: 'Magma Pass',
    skyColor: 0x2b0808,
    fogColor: 0x3d0c0c,
    sunColor: 0xff3300,
    sunPos: [-50, 40, -40],
    groundColor: 0x361212,
    asphaltColor1: 0x180b0b,
    asphaltColor2: 0x211010,
    stripeColor: 0xff4500,
    wallColorA: 0xff1a00,
    wallColorB: 0xff8800,
    deepWaterColor: 0x200000,
    shallowWaterColor: 0x660000
  },
  cherry: {
    id: 'cherry',
    name: 'Sakura Highway',
    skyColor: 0xf7c1d7,
    fogColor: 0xf7c1d7,
    sunColor: 0xffe6f0,
    sunPos: [-40, 110, 30],
    groundColor: 0x803250,
    asphaltColor1: 0x261e22,
    asphaltColor2: 0x30262b,
    stripeColor: 0xffffff,
    wallColorA: 0xe05285,
    wallColorB: 0xffffff,
    deepWaterColor: 0x2b101c,
    shallowWaterColor: 0x8a385c
  },
  canyon: {
    id: 'canyon',
    name: 'Grand Canyon',
    skyColor: 0xcc5833,
    fogColor: 0xcc5833,
    sunColor: 0xffa040,
    sunPos: [-90, 45, 10],
    groundColor: 0x9e381b,
    asphaltColor1: 0x2b1f1a,
    asphaltColor2: 0x332620,
    stripeColor: 0xffcc00,
    wallColorA: 0x992b15,
    wallColorB: 0xe6b89c,
    deepWaterColor: 0x2b0d05,
    shallowWaterColor: 0x853218
  },
  twilight: {
    id: 'twilight',
    name: 'Lavender Dusk',
    skyColor: 0x251c38,
    fogColor: 0x251c38,
    sunColor: 0xc482ff,
    sunPos: [-70, 55, -20],
    groundColor: 0x281642,
    asphaltColor1: 0x171221,
    asphaltColor2: 0x1f182c,
    stripeColor: 0xe2bbfd,
    wallColorA: 0x8a2be2,
    wallColorB: 0xd8bfd8,
    deepWaterColor: 0x0d0717,
    shallowWaterColor: 0x3e1d6e
  },
  glacier: {
    id: 'glacier',
    name: 'Frozen Tundra',
    skyColor: 0x83c5be,
    fogColor: 0x83c5be,
    sunColor: 0xe0fbfc,
    sunPos: [40, 95, 40],
    groundColor: 0x2b5d66,
    asphaltColor1: 0x152328,
    asphaltColor2: 0x1b2d33,
    stripeColor: 0x90e0ef,
    wallColorA: 0x00b4d8,
    wallColorB: 0xcaf0f8,
    deepWaterColor: 0x002b36,
    shallowWaterColor: 0x0077b6
  },
  oasis: {
    id: 'oasis',
    name: 'Palm Oasis',
    skyColor: 0x48cae4,
    fogColor: 0x48cae4,
    sunColor: 0xfff3b0,
    sunPos: [-50, 115, 30],
    groundColor: 0x226b47,
    asphaltColor1: 0x1e2d27,
    asphaltColor2: 0x273831,
    stripeColor: 0xffd166,
    wallColorA: 0x52b788,
    wallColorB: 0xfff3b0,
    deepWaterColor: 0x003f4f,
    shallowWaterColor: 0x00b4d8
  },
  sci_fi: {
    id: 'sci_fi',
    name: 'Cosmic Void',
    skyColor: 0x0b091a,
    fogColor: 0x0b091a,
    sunColor: 0x7209b7,
    sunPos: [0, 120, -50],
    groundColor: 0x130e38,
    asphaltColor1: 0x0d0a1c,
    asphaltColor2: 0x120e26,
    stripeColor: 0x4cc9f0,
    wallColorA: 0xf72585,
    wallColorB: 0x4361ee,
    deepWaterColor: 0x03010a,
    shallowWaterColor: 0x240046
  }
};

// --- GAMEPLAY BALANCING ---
const SEG_LEN = 20;      // length of each track segment
const NUM_SEGMENTS = 1000;     // total segments of infinite path (20,000 meters!)
const ROAD_WIDTH = 16;      // full road width
const HALF_ROAD = ROAD_WIDTH / 2;
const CRASH_LIMIT = 1.55;    // past this, the car flies off road/crashes
const CAR_HEIGHT = 0.0;
const GROUND_CLEARANCE = 0.02;
const MAX_SPEED = 62;      // world units/s (approx 145 km/h)
const BASE_ACCEL = 9;      // speed up rate
const COAST_DECEL = 5;     // natural speed decay
const OFFROAD_DECEL = 22;   // speed decay when driving on grass/water
const STEER_RATE = 2.6;    // how fast lane is updated based on steer input
const TOTAL_TRACK_LEN = SEG_LEN * NUM_SEGMENTS;
const SEA_WIDTH = 260;
const SEA_COLS = 8;
const SEA_DROP = 12.5;

// --- SEA SHADER SOURCES ---
const SEA_VERT = `
  precision mediump float;
  uniform float uTime;
  attribute float aShore;
  varying float vShore;
  varying float vWave;
  varying float vFogDist;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main(){
    vec3 pos = position;
    
    // Wave calculations
    float w1_arg = pos.x*0.055 + uTime*1.3;
    float w2_arg = pos.z*0.05  - uTime*1.6 + pos.x*0.02;
    float w3_arg = (pos.x+pos.z)*0.09 + uTime*0.85;
    float chop_arg = pos.x*0.9 + pos.z*0.7 + uTime*2.4;
    
    float wave1 = sin(w1_arg) * 0.42;
    float wave2 = sin(w2_arg) * 0.30;
    float wave3 = sin(w3_arg) * 0.16;
    float chop  = sin(chop_arg) * 0.035;
    
    float h = wave1 + wave2 + wave3 + chop;
    pos.y += h;
    vWave = h;
    vShore = aShore;
    
    // Compute analytical derivatives for perfect normals
    float dx1 = 0.42 * 0.055 * cos(w1_arg);
    float dz1 = 0.0;
    
    float dx2 = 0.30 * 0.02 * cos(w2_arg);
    float dz2 = 0.30 * 0.05 * cos(w2_arg);
    
    float dx3 = 0.16 * 0.09 * cos(w3_arg);
    float dz3 = 0.16 * 0.09 * cos(w3_arg);
    
    float dx_chop = 0.035 * 0.9 * cos(chop_arg);
    float dz_chop = 0.035 * 0.7 * cos(chop_arg);
    
    float dh_dx = dx1 + dx2 + dx3 + dx_chop;
    float dh_dz = dz1 + dz2 + dz3 + dz_chop;
    
    vec3 localNormal = normalize(vec3(-dh_dx, 1.0, -dh_dz));
    
    vNormal = normalize(normalMatrix * localNormal);
    
    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    vFogDist = length(cameraPosition - worldPos.xyz);
    
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SEA_FRAG = `
  precision mediump float;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uFoam;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uTime;
  uniform vec3 uSunDir;
  varying float vShore;
  varying float vWave;
  varying float vFogDist;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main(){
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewDir);
    vec3 sunDir = normalize(uSunDir);
    
    float waveFactor = (vWave + 0.88) / 1.76;
    vec3 shallowColor = mix(uShallow, uShallow * 1.5, clamp(waveFactor, 0.0, 1.0));
    vec3 base = mix(shallowColor, uDeep, smoothstep(0.0, 0.85, vShore));

    float shoreBase = smoothstep(0.85, 1.0, 1.0 - vShore);
    float surge = 0.5 + 0.5 * sin((1.0 - vShore) * 15.0 - uTime * 2.5);
    float shoreFoam = shoreBase * (0.4 + 0.6 * surge);

    float crestFoam = smoothstep(0.28, 0.55, vWave);
    float foam = clamp(shoreFoam + crestFoam * 0.8, 0.0, 1.0);
    vec3 color = mix(base, uFoam, foam);

    vec3 halfDir = normalize(sunDir + viewDir);
    float spec = pow(max(0.0, dot(normal, halfDir)), 120.0);
    vec3 specularColor = vec3(1.0, 0.95, 0.85) * spec * 1.2 * (1.0 - foam);

    float sparkle = pow(max(0.0, sin(vShore * 120.0 + uTime * 4.0) * cos((1.0 - vShore) * 80.0 - uTime * 3.5)), 12.0);
    color += specularColor + sparkle * 0.18 * (1.0 - vShore);

    float fresnel = pow(1.0 - max(0.0, dot(normal, viewDir)), 5.0);
    vec3 skyColor = uFogColor * 1.2;
    color = mix(color, skyColor, fresnel * 0.45);

    float fogF = clamp((vFogDist - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0);
    color = mix(color, uFogColor, fogF);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private onUpdate: (distance: number, speed: number, boostTimer?: number, engineHealth?: number, fuel?: number) => void;
  private onCrash: () => void;
  private onObstacleHit: () => void;
  public onDriverShout?: (phrase: string) => void;

  // Three.js items
  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private hemiLight!: THREE.HemisphereLight;
  private sunLight!: THREE.DirectionalLight;
  private groundMesh!: THREE.Mesh;
  
  // Track geometry path
  private pathPoints: Array<{x: number, y: number, z: number, rightX: number, rightZ: number, yaw: number}> = [];
  
  // Custom meshes
  private playerCarMesh!: THREE.Group;
  private carBodyMaterial!: THREE.MeshStandardMaterial;
  private roadMesh!: THREE.Mesh;
  private stripeMesh!: THREE.Mesh;
  private wallMesh!: THREE.Mesh;
  private embankmentMesh!: THREE.Mesh;
  private footpathMesh!: THREE.Mesh;
  private seaMesh!: THREE.Mesh;
  private seaMaterial!: THREE.ShaderMaterial;
  private sceneryGroup!: THREE.Group;
  private splashSprites: Array<{sprite: THREE.Sprite, phase: number, freq: number, baseScale: number}> = [];
  
  // Enhanced Car Visuals
  private headlightMaterial: THREE.MeshStandardMaterial | null = null;
  private taillightMaterial: THREE.MeshStandardMaterial | null = null;
  private leftHeadlightSource: THREE.SpotLight | null = null;
  private rightHeadlightSource: THREE.SpotLight | null = null;
  private underglowSource: THREE.PointLight | null = null;
  private playerHeadlightBeams: THREE.Mesh[] = [];
  private wheelGroups: THREE.Group[] = [];
  private exhaustFlames: THREE.Mesh[] = [];
  private dustGroup!: THREE.Group;
  private dustParticles: Array<{ mesh: THREE.Mesh, age: number, maxAge: number, velX: number, velY: number, velZ: number }> = [];
  private currentCameraDistance = 11.5;
  private sceneryFrameCounter = 0;
  private sunVisualGroup: THREE.Group | null = null;
  private sunRaysSprite: THREE.Sprite | null = null;
  private moonVisualGroup: THREE.Group | null = null;
  public cameraView: 'chase' | 'front' = 'chase';

  // Falling into sea physics state properties
  private isFallingIntoSea = false;
  private fallPosX = 0;
  private fallPosY = 0;
  private fallPosZ = 0;
  private fallVelX = 0;
  private fallVelY = 0;
  private fallVelZ = 0;
  private fallRotPitch = 0;
  private fallRotRoll = 0;
  private fallRotYaw = 0;
  private fallRotVelPitch = 0;
  private fallRotVelRoll = 0;
  private fallRotVelYaw = 0;
  private hasSplashed = false;
  private splashTimer = 0;
  private waterSplashGroup!: THREE.Group;
  private waterSplashParticles: Array<{
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;
    age: number;
    maxAge: number;
    initialScale: number;
  }> = [];
  private sparkParticles: Array<{
    mesh: THREE.Mesh;
    velocity: THREE.Vector3;
    age: number;
    maxAge: number;
    size: number;
  }> = [];

  // Shared geometries and materials to optimize particle creation/destruction and avoid GC sweeps
  private sharedSparkGeometry!: THREE.SphereGeometry;
  private sharedDustGeometry!: THREE.SphereGeometry;
  private sharedWaterSplashGeometry!: THREE.SphereGeometry;
  private sharedBubbleGeometry!: THREE.SphereGeometry;

  private sharedDustMaterialTarmac!: THREE.MeshBasicMaterial;
  private sharedDustMaterialOffroad!: THREE.MeshBasicMaterial;
  private sharedSparkMaterialYellow!: THREE.MeshBasicMaterial;
  private sharedSparkMaterialOrange!: THREE.MeshBasicMaterial;
  private sharedSplashMaterial!: THREE.MeshBasicMaterial;
  private sharedBubbleMaterial!: THREE.MeshBasicMaterial;

  private beaconElements: Array<{ light?: THREE.PointLight; mesh?: THREE.Mesh }> = [];

  // Cached colors to prevent per-frame allocations in the render loop
  private cachedSkyColor = new THREE.Color();
  private stormColor1 = new THREE.Color();
  private stormColor2 = new THREE.Color();

  // Rain and Lightning Weather
  private rainSegments: THREE.LineSegments | null = null;
  private rainPositions: Float32Array | null = null;
  private rainSpeeds: Float32Array | null = null;
  private lightningIntensity = 0;
  private nextLightningTime = 0;

  // Obstacles with precalculated coordinates and speeds
  private obstacles: Array<Obstacle & {
    baseX: number;
    baseY: number;
    baseZ: number;
    yaw: number;
    speed: number;
    initialDist: number;
    hitPosX?: number;
    hitPosY?: number;
    hitPosZ?: number;
    velX?: number;
    velY?: number;
    velZ?: number;
    rotX?: number;
    rotY?: number;
    rotZ?: number;
    rotVelX?: number;
    rotVelY?: number;
    rotVelZ?: number;
  }> = [];

  // Coins with precalculated coordinates
  private coins: Array<{ dist: number, lane: number, mesh: THREE.Mesh, collected: boolean, baseX: number, baseY: number, baseZ: number, yaw: number }> = [];
  
  private isMobile = false;

  // Scenery spawns for sliding window
  private scenerySpawns: Array<{
    type: string;
    x: number;
    y: number;
    z: number;
    yaw: number;
    side: number;
    distance: number;
    extra?: any;
    mesh: THREE.Group | THREE.Mesh | null;
    _cachedMesh?: THREE.Group | THREE.Mesh | null;
  }> = [];

  private coinGeometry: THREE.ExtrudeGeometry | null = null;
  private coinMaterial: THREE.MeshStandardMaterial | null = null;
  public coinsCollected = 0;
  private onCoinCollected?: (coins: number) => void;

  // Boost pads with precalculated coordinates
  private boosts: Array<{ dist: number, lane: number, mesh: THREE.Group, cooldownTimer: number, baseX: number, baseY: number, baseZ: number, yaw: number }> = [];
  private boostGeometry: THREE.ExtrudeGeometry | null = null;
  private boostMaterial: THREE.MeshStandardMaterial | null = null;
  private boostTimer = 0;

  // Fuel canister variables
  public fuel = 100.0;
  private fuels: Array<{ dist: number, lane: number, mesh: THREE.Group, collected: boolean, baseX: number, baseY: number, baseZ: number, yaw: number }> = [];
  public onOutOfFuel?: () => void;

  // Animation tracking
  private animationId: number | null = null;
  private lastTime = 0;

  // Active game settings
  private currentThemeId: ThemeId;
  private initialSelectedThemeId: ThemeId = 'day';
  private targetThemeId: ThemeId | null = null;
  private sourceThemeId: ThemeId | null = null;
  private themeTransitionProgress = 1.0;
  private themeTransitionDuration = 4.0; // Smooth 4 seconds transition
  public onThemeChanged?: (themeId: ThemeId) => void;
  private currentCarColorId: CarColorId;
  private currentCarFinishId: CarFinishId = 'metallic';
  private startSafetyTimer = 0;

  // Active state
  public isRunning = false;
  public isGameActive = false;
  public isPaused = false;
  public distance = 0;
  public trackDist = 0;
  public speed = 0;
  public lane = 0; // -1.55 .. 1.55
  public steerInput = 0; // -1 .. 1
  public gasPressed = false;
  public isCrashed = false;
  
  // Engine health and invincibility fields
  public engineHealth = 100;
  private invincibilityTimer = 0;

  constructor(
    canvas: HTMLCanvasElement,
    initialTheme: ThemeId,
    initialCarColor: CarColorId,
    initialCarFinish: CarFinishId = 'metallic',
    onUpdate: (distance: number, speed: number, boostTimer?: number, engineHealth?: number, fuel?: number) => void,
    onCrash: () => void,
    onObstacleHit: () => void,
    onCoinCollected?: (coinsCount: number) => void
  ) {
    this.canvas = canvas;
    this.currentThemeId = initialTheme;
    this.sourceThemeId = initialTheme;
    this.targetThemeId = initialTheme;
    this.currentCarColorId = initialCarColor;
    this.currentCarFinishId = initialCarFinish;
    this.onUpdate = onUpdate;
    this.onCrash = onCrash;
    this.onObstacleHit = onObstacleHit;
    this.onCoinCollected = onCoinCollected;

    this.initThree();
    this.generateTrackPath();
    this.buildTrackRoad();
    this.buildScenery();
    this.buildSea();
    this.buildSplashSprites();
    this.buildPlayerCar();
    this.buildObstacles();
    this.buildCoins();
    this.buildBoosts();
    this.buildFuels();

    this.applyTheme(initialTheme);
    this.applyCarColor(initialCarColor);
    this.applyCarFinish(initialCarFinish);

    // Setup Window Resize
    window.addEventListener('resize', this.handleResize);
    this.handleResize();

    // Start rendering loop immediately for main menu preview
    this.isRunning = true;
    this.isGameActive = false;
    this.lastTime = performance.now();
    this.animate(this.lastTime);
  }

  private initThree() {
    this.isMobile = typeof navigator !== 'undefined' && (
      /Mobi|Android|iPhone|iPad|iPod|Touch/i.test(navigator.userAgent) ||
      ('ontouchstart' in window && window.innerWidth < 1024)
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
      precision: 'mediump',
      alpha: false,
      depth: true,
      stencil: false,
      logarithmicDepthBuffer: false
    });
    const targetPixelRatio = this.isMobile ? Math.min(window.devicePixelRatio || 1, 1.0) : Math.min(window.devicePixelRatio || 1, 1.25);
    this.renderer.setPixelRatio(targetPixelRatio);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    this.scene = new THREE.Scene();
    
    // Camera
    this.camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 1000);

    // Lights
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x3a5230, 1.1);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff2d8, 1.4);
    this.scene.add(this.sunLight);

    // Large generic green ground plane below water level
    const groundGeo = new THREE.PlaneGeometry(4000, 4000, 1, 1);
    const groundMat = new THREE.MeshLambertMaterial({ color: 0x3f7d3a });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.rotation.x = -Math.PI / 2;
    this.groundMesh.position.y = -0.1;
    this.scene.add(this.groundMesh);

    // Dynamic tyre smoke / dust particles container
    this.dustGroup = new THREE.Group();
    this.scene.add(this.dustGroup);

    // Water plunge splash particles container
    this.waterSplashGroup = new THREE.Group();
    this.scene.add(this.waterSplashGroup);

    // Initialize shared geometries to prevent per-particle allocations
    this.sharedSparkGeometry = new THREE.SphereGeometry(1.0, 4, 3);
    this.sharedDustGeometry = new THREE.SphereGeometry(1.0, 5, 4);
    this.sharedWaterSplashGeometry = new THREE.SphereGeometry(1.0, 4, 3);
    this.sharedBubbleGeometry = new THREE.SphereGeometry(1.0, 3, 3);

    // Shared materials to prevent per-particle allocations and GC sweeps
    this.sharedDustMaterialTarmac = new THREE.MeshBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.45, depthWrite: false });
    this.sharedDustMaterialOffroad = new THREE.MeshBasicMaterial({ color: 0x9a805a, transparent: true, opacity: 0.45, depthWrite: false });
    this.sharedSparkMaterialYellow = new THREE.MeshBasicMaterial({ color: 0xffdd44, transparent: true, opacity: 0.95 });
    this.sharedSparkMaterialOrange = new THREE.MeshBasicMaterial({ color: 0xff5511, transparent: true, opacity: 0.95 });
    this.sharedSplashMaterial = new THREE.MeshBasicMaterial({ color: 0x73b9e6, transparent: true, opacity: 0.85, depthWrite: false });
    this.sharedBubbleMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65, depthWrite: false });

    // Build the realistic visual sun group
    this.buildVisualSun();

    // Build the realistic visual moon group
    this.buildVisualMoon();
  }

  private buildVisualSun() {
    this.sunVisualGroup = new THREE.Group();
    this.scene.add(this.sunVisualGroup);

    // 1. Core Sprite Texture
    const coreCnv = document.createElement('canvas');
    coreCnv.width = coreCnv.height = 128;
    const coreCtx = coreCnv.getContext('2d')!;
    const coreGrad = coreCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
    coreGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
    coreGrad.addColorStop(0.2, 'rgba(255, 255, 240, 0.95)');
    coreGrad.addColorStop(0.5, 'rgba(255, 240, 180, 0.45)');
    coreGrad.addColorStop(1.0, 'rgba(255, 240, 180, 0.0)');
    coreCtx.fillStyle = coreGrad;
    coreCtx.fillRect(0, 0, 128, 128);
    const coreTex = new THREE.CanvasTexture(coreCnv);

    const coreMat = new THREE.SpriteMaterial({
      map: coreTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const coreSprite = new THREE.Sprite(coreMat);
    coreSprite.scale.set(22, 22, 1);
    this.sunVisualGroup.add(coreSprite);

    // 2. Beautiful Soft Inner Glow / Corona
    const glowCnv = document.createElement('canvas');
    glowCnv.width = glowCnv.height = 256;
    const glowCtx = glowCnv.getContext('2d')!;
    const glowGrad = glowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    glowGrad.addColorStop(0, 'rgba(255, 235, 180, 0.95)');
    glowGrad.addColorStop(0.25, 'rgba(255, 180, 60, 0.6)');
    glowGrad.addColorStop(0.6, 'rgba(255, 110, 20, 0.2)');
    glowGrad.addColorStop(1.0, 'rgba(255, 60, 0, 0.0)');
    glowCtx.fillStyle = glowGrad;
    glowCtx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCnv);

    const glowMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const glowSprite = new THREE.Sprite(glowMat);
    glowSprite.scale.set(65, 65, 1);
    this.sunVisualGroup.add(glowSprite);

    // 3. Immersive Giant Atmosphere / Lens Bloom
    const bloomCnv = document.createElement('canvas');
    bloomCnv.width = bloomCnv.height = 512;
    const bloomCtx = bloomCnv.getContext('2d')!;
    const bloomGrad = bloomCtx.createRadialGradient(256, 256, 0, 256, 256, 256);
    bloomGrad.addColorStop(0, 'rgba(255, 170, 50, 0.28)');
    bloomGrad.addColorStop(0.35, 'rgba(255, 110, 30, 0.12)');
    bloomGrad.addColorStop(0.7, 'rgba(255, 70, 10, 0.03)');
    bloomGrad.addColorStop(1.0, 'rgba(255, 50, 0, 0.0)');
    bloomCtx.fillStyle = bloomGrad;
    bloomCtx.fillRect(0, 0, 512, 512);
    const bloomTex = new THREE.CanvasTexture(bloomCnv);

    const bloomMat = new THREE.SpriteMaterial({
      map: bloomTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const bloomSprite = new THREE.Sprite(bloomMat);
    bloomSprite.scale.set(220, 220, 1);
    this.sunVisualGroup.add(bloomSprite);

    // 4. Shimmering Sun Rays / Spokes
    const raysCnv = document.createElement('canvas');
    raysCnv.width = raysCnv.height = 512;
    const raysCtx = raysCnv.getContext('2d')!;
    
    // Draw 10 smooth, fine radial lines
    const numRays = 10;
    const center = 256;
    raysCtx.translate(center, center);
    
    for (let i = 0; i < numRays; i++) {
      const angle = (i / numRays) * Math.PI * 2;
      const rayGrad = raysCtx.createLinearGradient(0, 0, Math.cos(angle) * 240, Math.sin(angle) * 240);
      rayGrad.addColorStop(0, 'rgba(255, 245, 210, 0.35)');
      rayGrad.addColorStop(0.15, 'rgba(255, 200, 100, 0.12)');
      rayGrad.addColorStop(0.6, 'rgba(255, 140, 40, 0.03)');
      rayGrad.addColorStop(1.0, 'rgba(255, 100, 0, 0.0)');
      
      raysCtx.beginPath();
      raysCtx.strokeStyle = rayGrad;
      raysCtx.lineWidth = 4 + (i % 2) * 4; // alternate thickness for organic feel
      raysCtx.moveTo(0, 0);
      raysCtx.lineTo(Math.cos(angle) * 240, Math.sin(angle) * 240);
      raysCtx.stroke();
    }
    
    const raysTex = new THREE.CanvasTexture(raysCnv);
    const raysMat = new THREE.SpriteMaterial({
      map: raysTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    this.sunRaysSprite = new THREE.Sprite(raysMat);
    this.sunRaysSprite.scale.set(160, 160, 1);
    this.sunVisualGroup.add(this.sunRaysSprite);
  }

  private buildVisualMoon() {
    this.moonVisualGroup = new THREE.Group();
    this.scene.add(this.moonVisualGroup);

    // 1. Detailed procedural Moon Texture on Canvas
    const moonCnv = document.createElement('canvas');
    moonCnv.width = moonCnv.height = 256;
    const moonCtx = moonCnv.getContext('2d')!;

    // Clear canvas as transparent
    moonCtx.clearRect(0, 0, 256, 256);

    const cx = 128;
    const cy = 128;
    const r = 80; // moon disk radius

    // Create base 3D spherical shading gradient
    // Slightly offset center to give a realistic 3D shadowed limb
    const moonGrad = moonCtx.createRadialGradient(cx - 15, cy - 15, 10, cx, cy, r);
    moonGrad.addColorStop(0, 'rgba(240, 245, 255, 1.0)');     // bright side
    moonGrad.addColorStop(0.7, 'rgba(215, 225, 245, 1.0)');   // main body
    moonGrad.addColorStop(0.95, 'rgba(175, 185, 210, 1.0)');  // terminator edge
    moonGrad.addColorStop(1.0, 'rgba(140, 150, 180, 0.9)');   // dark limb

    // Draw main moon body
    moonCtx.beginPath();
    moonCtx.arc(cx, cy, r, 0, Math.PI * 2);
    moonCtx.fillStyle = moonGrad;
    moonCtx.fill();

    // Add realistic lunar Maria (dark seas)
    const maria = [
      { x: cx - 25, y: cy - 25, rx: 32, ry: 22, rot: 0.2, op: 0.28 }, // Mare Imbrium
      { x: cx + 25, y: cy - 15, rx: 25, ry: 20, rot: -0.3, op: 0.25 }, // Mare Serenitatis
      { x: cx + 35, y: cy + 15, rx: 28, ry: 18, rot: 0.1, op: 0.26 }, // Mare Tranquillitatis
      { x: cx - 35, y: cy + 20, rx: 35, ry: 28, rot: -0.15, op: 0.22 }, // Oceanus Procellarum
      { x: cx + 10, y: cy + 40, rx: 20, ry: 15, rot: 0.4, op: 0.24 }, // Mare Fecunditatis
      { x: cx - 15, y: cy + 45, rx: 18, ry: 12, rot: -0.2, op: 0.20 }, // Mare Nubium
    ];

    moonCtx.fillStyle = 'rgba(70, 85, 120, 1.0)'; // dark lunar basalt color
    maria.forEach(m => {
      moonCtx.save();
      moonCtx.globalAlpha = m.op;
      moonCtx.translate(m.x, m.y);
      moonCtx.rotate(m.rot);
      moonCtx.beginPath();
      moonCtx.ellipse(0, 0, m.rx, m.ry, 0, 0, Math.PI * 2);
      moonCtx.fill();
      moonCtx.restore();
    });

    // Add famous bright craters & ray systems (e.g. Tycho at the bottom)
    // Tycho Crater
    const tychoX = cx - 15;
    const tychoY = cy + 50;
    
    // Draw Tycho rays
    moonCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    moonCtx.lineWidth = 1.5;
    const numRays = 12;
    for (let i = 0; i < numRays; i++) {
      const angle = (i / numRays) * Math.PI * 2;
      const length = 40 + Math.random() * 50;
      moonCtx.beginPath();
      moonCtx.moveTo(tychoX, tychoY);
      moonCtx.lineTo(tychoX + Math.cos(angle) * length, tychoY + Math.sin(angle) * length);
      moonCtx.stroke();
    }

    // Tycho crater core
    moonCtx.beginPath();
    moonCtx.arc(tychoX, tychoY, 5, 0, Math.PI * 2);
    moonCtx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    moonCtx.fill();
    moonCtx.strokeStyle = 'rgba(150, 170, 200, 0.5)';
    moonCtx.lineWidth = 1.5;
    moonCtx.stroke();

    // Copernicus crater
    const copX = cx - 30;
    const copY = cy - 5;
    moonCtx.beginPath();
    moonCtx.arc(copX, copY, 4, 0, Math.PI * 2);
    moonCtx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    moonCtx.fill();
    moonCtx.strokeStyle = 'rgba(160, 180, 210, 0.4)';
    moonCtx.stroke();

    // Kepler crater
    const kepX = cx - 45;
    const kepY = cy + 15;
    moonCtx.beginPath();
    moonCtx.arc(kepX, kepY, 3, 0, Math.PI * 2);
    moonCtx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    moonCtx.fill();

    // Add a soft edge feathering to the moon limb
    const featherGrad = moonCtx.createRadialGradient(cx, cy, r - 4, cx, cy, r);
    featherGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    featherGrad.addColorStop(1, 'rgba(6, 8, 16, 0.45)'); // Blend with sky color
    moonCtx.fillStyle = featherGrad;
    moonCtx.globalCompositeOperation = 'source-over';
    moonCtx.beginPath();
    moonCtx.arc(cx, cy, r, 0, Math.PI * 2);
    moonCtx.fill();

    // Convert canvas to THREE.Texture
    const moonTex = new THREE.CanvasTexture(moonCnv);

    const moonMat = new THREE.SpriteMaterial({
      map: moonTex,
      transparent: true,
      blending: THREE.NormalBlending, // Normal blending so craters are solid and block background
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const moonSprite = new THREE.Sprite(moonMat);
    moonSprite.scale.set(30, 30, 1);
    this.moonVisualGroup.add(moonSprite);

    // 2. Volumetric Lunar Glow / Atmosphere Halo
    const haloCnv = document.createElement('canvas');
    haloCnv.width = haloCnv.height = 256;
    const haloCtx = haloCnv.getContext('2d')!;
    const haloGrad = haloCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    haloGrad.addColorStop(0, 'rgba(215, 230, 255, 0.65)');
    haloGrad.addColorStop(0.2, 'rgba(180, 205, 255, 0.40)');
    haloGrad.addColorStop(0.5, 'rgba(120, 160, 255, 0.12)');
    haloGrad.addColorStop(1.0, 'rgba(80, 120, 255, 0.0)');
    haloCtx.fillStyle = haloGrad;
    haloCtx.fillRect(0, 0, 256, 256);
    const haloTex = new THREE.CanvasTexture(haloCnv);

    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      blending: THREE.AdditiveBlending, // Glow blends with background
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.scale.set(75, 75, 1);
    this.moonVisualGroup.add(haloSprite);

    // 3. Giant Lunar Corona Bloom
    const bloomCnv = document.createElement('canvas');
    bloomCnv.width = bloomCnv.height = 512;
    const bloomCtx = bloomCnv.getContext('2d')!;
    const bloomGrad = bloomCtx.createRadialGradient(256, 256, 0, 256, 256, 256);
    bloomGrad.addColorStop(0, 'rgba(180, 210, 255, 0.15)');
    bloomGrad.addColorStop(0.4, 'rgba(100, 150, 255, 0.05)');
    bloomGrad.addColorStop(1.0, 'rgba(50, 100, 255, 0.0)');
    bloomCtx.fillStyle = bloomGrad;
    bloomCtx.fillRect(0, 0, 512, 512);
    const bloomTex = new THREE.CanvasTexture(bloomCnv);

    const bloomMat = new THREE.SpriteMaterial({
      map: bloomTex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      fog: false
    });
    const bloomSprite = new THREE.Sprite(bloomMat);
    bloomSprite.scale.set(200, 200, 1);
    this.moonVisualGroup.add(bloomSprite);
  }

  private generateTrackPath() {
    const plan: Array<{curve: number, hill: number}> = [];
    const pushSegments = (count: number, curve: number, hill: number) => {
      for (let i = 0; i < count; i++) plan.push({ curve, hill });
    };

    // Starting straight section (about 30 segments) to let player gain control
    pushSegments(30, 0, 0);

    let segmentCount = 30;
    while (segmentCount < NUM_SEGMENTS - 30) {
      const type = Math.random();
      const count = 15 + Math.floor(Math.random() * 25);
      
      if (type < 0.25) {
        // Straight road
        pushSegments(count, 0, 0);
      } else if (type < 0.45) {
        // Gentle curve left
        const hill = (Math.random() < 0.35) ? (Math.random() - 0.5) * 0.3 : 0;
        pushSegments(count, 0.015 + Math.random() * 0.015, hill);
      } else if (type < 0.65) {
        // Gentle curve right
        const hill = (Math.random() < 0.35) ? (Math.random() - 0.5) * 0.3 : 0;
        pushSegments(count, -0.015 - Math.random() * 0.015, hill);
      } else if (type < 0.82) {
        // Flat curve S-section (left-right or right-left)
        const sign = Math.random() < 0.5 ? 1 : -1;
        const curveVal = 0.02 + Math.random() * 0.015;
        pushSegments(Math.floor(count / 2), sign * curveVal, 0);
        pushSegments(Math.floor(count / 2), -sign * curveVal, 0);
      } else {
        // Dynamic roller-coaster hills (climbs & dips)
        const hillVal = 0.35 + Math.random() * 0.35;
        const sign = Math.random() < 0.5 ? 1 : -1;
        pushSegments(Math.floor(count / 2), 0, sign * hillVal);
        pushSegments(Math.floor(count / 2), 0, -sign * hillVal);
      }
      segmentCount += count;
    }

    while (plan.length < NUM_SEGMENTS) {
      plan.push({ curve: 0, hill: 0 });
    }

    // Integrate curves/hills to establish exact 3D path coordinates
    let x = 0, y = 6, z = 0, yaw = 0;
    this.pathPoints.push({ x, y, z, rightX: Math.cos(yaw), rightZ: Math.sin(yaw), yaw });
    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const seg = plan[i];
      yaw += seg.curve;
      y += seg.hill;
      // Clamp y so the track doesn't go below sea level
      if (y < 2.0) y = 2.0;
      if (y > 28.0) y = 28.0; // clamp max height too
      x += Math.sin(yaw) * SEG_LEN;
      z += -Math.cos(yaw) * SEG_LEN;
      this.pathPoints.push({ x, y, z, rightX: Math.cos(yaw), rightZ: Math.sin(yaw), yaw });
    }
  }

  private getPointOnTrack(dist: number) {
    if (dist < 0) {
      const p0 = this.pathPoints[0];
      const fwdX = Math.sin(p0.yaw);
      const fwdZ = -Math.cos(p0.yaw);
      return {
        x: p0.x + fwdX * dist,
        y: p0.y,
        z: p0.z + fwdZ * dist,
        rightX: p0.rightX,
        rightZ: p0.rightZ,
        yaw: p0.yaw
      };
    }
    if (dist >= TOTAL_TRACK_LEN) {
      const pN = this.pathPoints[this.pathPoints.length - 1];
      const over = dist - TOTAL_TRACK_LEN;
      const fwdX = Math.sin(pN.yaw);
      const fwdZ = -Math.cos(pN.yaw);
      return {
        x: pN.x + fwdX * over,
        y: pN.y,
        z: pN.z + fwdZ * over,
        rightX: pN.rightX,
        rightZ: pN.rightZ,
        yaw: pN.yaw
      };
    }

    const f = dist / SEG_LEN;
    let i = Math.floor(f);
    if (i >= this.pathPoints.length - 1) i = this.pathPoints.length - 2;
    const t = f - i;
    const a = this.pathPoints[i], b = this.pathPoints[i + 1];
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
      rightX: a.rightX + (b.rightX - a.rightX) * t,
      rightZ: a.rightZ + (b.rightZ - a.rightZ) * t,
      yaw: a.yaw + (b.yaw - a.yaw) * t
    };
  }

  private buildTrackRoad() {
    const srcThemeId = this.sourceThemeId || this.currentThemeId;
    const tgtThemeId = this.targetThemeId || this.currentThemeId;
    const srcTheme = THEMES[srcThemeId];
    const tgtTheme = THEMES[tgtThemeId];

    const colA_src = new THREE.Color(srcTheme.asphaltColor1);
    const colA_tgt = new THREE.Color(tgtTheme.asphaltColor1);
    const colA = new THREE.Color().lerpColors(colA_src, colA_tgt, this.themeTransitionProgress);

    const colB_src = new THREE.Color(srcTheme.asphaltColor2);
    const colB_tgt = new THREE.Color(tgtTheme.asphaltColor2);
    const colB = new THREE.Color().lerpColors(colB_src, colB_tgt, this.themeTransitionProgress);

    const sColor_src = new THREE.Color(srcTheme.stripeColor);
    const sColor_tgt = new THREE.Color(tgtTheme.stripeColor);
    const sColor = new THREE.Color().lerpColors(sColor_src, sColor_tgt, this.themeTransitionProgress);

    const isSeaBridgeSrc = srcThemeId === 'sea';
    const isSeaBridgeTgt = tgtThemeId === 'sea';

    const wColorA_src = isSeaBridgeSrc ? new THREE.Color(0xC0362C) : new THREE.Color(srcTheme.wallColorA);
    const wColorA_tgt = isSeaBridgeTgt ? new THREE.Color(0xC0362C) : new THREE.Color(tgtTheme.wallColorA);
    const wColorA = new THREE.Color().lerpColors(wColorA_src, wColorA_tgt, this.themeTransitionProgress);

    const wColorB_src = isSeaBridgeSrc ? new THREE.Color(0xffffff) : new THREE.Color(srcTheme.wallColorB);
    const wColorB_tgt = isSeaBridgeTgt ? new THREE.Color(0xffffff) : new THREE.Color(tgtTheme.wallColorB);
    const wColorB = new THREE.Color().lerpColors(wColorB_src, wColorB_tgt, this.themeTransitionProgress);

    const groundCol_src = new THREE.Color(srcTheme.groundColor);
    const groundCol_tgt = new THREE.Color(tgtTheme.groundColor);
    const groundCol = new THREE.Color().lerpColors(groundCol_src, groundCol_tgt, this.themeTransitionProgress);

    const theme = tgtTheme; // For general config purposes

    // Fast In-Place Dynamic Update if meshes already exist (Zero allocation)
    if (this.roadMesh && this.stripeMesh && this.wallMesh && this.embankmentMesh) {
      const pathLen = this.pathPoints.length - 1;

      // 1. Road vertex colors
      const rAttr = this.roadMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
      if (rAttr) {
        const arr = rAttr.array as Float32Array;
        let rIdx = 0;
        for (let i = 0; i < pathLen; i++) {
          const asphaltColor = (i % 2 === 0) ? colA : colB;
          const r = asphaltColor.r, g = asphaltColor.g, b = asphaltColor.b;
          for (let k = 0; k < 6; k++) {
            arr[rIdx++] = r; arr[rIdx++] = g; arr[rIdx++] = b;
          }
        }
        rAttr.needsUpdate = true;
      }

      // 2. Stripe vertex colors
      const sAttr = this.stripeMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
      if (sAttr) {
        const arr = sAttr.array as Float32Array;
        let sIdx = 0;
        const sR = sColor.r, sG = sColor.g, sB = sColor.b;
        for (let i = 0; i < pathLen; i++) {
          if (i % 2 === 0) {
            for (let k = 0; k < 6; k++) {
              arr[sIdx++] = sR; arr[sIdx++] = sG; arr[sIdx++] = sB;
            }
          }
        }
        sAttr.needsUpdate = true;
      }

      // 3. Side wall vertex colors
      const wAttr = this.wallMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
      if (wAttr) {
        const arr = wAttr.array as Float32Array;
        let wIdx = 0;
        for (let i = 0; i < pathLen; i++) {
          const wallColor = (i % 6 < 3) ? wColorA : wColorB;
          const wR = wallColor.r, wG = wallColor.g, wB = wallColor.b;
          for (let k = 0; k < 12; k++) {
            arr[wIdx++] = wR; arr[wIdx++] = wG; arr[wIdx++] = wB;
          }
        }
        wAttr.needsUpdate = true;
      }

      // 4. Embankment vertex colors
      const eAttr = this.embankmentMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
      if (eAttr) {
        const arr = eAttr.array as Float32Array;
        let eIdx = 0;
        const innerR = groundCol.r * 0.7, innerG = groundCol.g * 0.7, innerB = groundCol.b * 0.7;
        const outerR = groundCol.r, outerG = groundCol.g, outerB = groundCol.b;

        for (let i = 0; i < pathLen; i++) {
          for (let k = 0; k < 6; k++) {
            arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          }
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;

          for (let k = 0; k < 6; k++) {
            arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          }
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          arr[eIdx++] = innerR; arr[eIdx++] = innerG; arr[eIdx++] = innerB;
          arr[eIdx++] = outerR; arr[eIdx++] = outerG; arr[eIdx++] = outerB;
        }
        eAttr.needsUpdate = true;
      }

      const rMat = this.roadMesh.material as THREE.MeshPhongMaterial;
      const isDarkOrWetSrc = ['night', 'rain', 'storm', 'snow'].includes(srcThemeId);
      const isDarkOrWetTgt = ['night', 'rain', 'storm', 'snow'].includes(tgtThemeId);
      const shininessSrc = isDarkOrWetSrc ? 85 : 15;
      const shininessTgt = isDarkOrWetTgt ? 85 : 15;
      const finalShininess = THREE.MathUtils.lerp(shininessSrc, shininessTgt, this.themeTransitionProgress);

      const specularSrc = new THREE.Color(isDarkOrWetSrc ? 0x777777 : 0x111111);
      const specularTgt = new THREE.Color(isDarkOrWetTgt ? 0x777777 : 0x111111);
      const finalSpecular = new THREE.Color().lerpColors(specularSrc, specularTgt, this.themeTransitionProgress);

      if (rMat) {
        rMat.shininess = finalShininess;
        rMat.specular.copy(finalSpecular);
        rMat.needsUpdate = true;
      }

      if (this.themeTransitionProgress < 1.0) {
        this.embankmentMesh.visible = (srcThemeId !== 'sea' || tgtThemeId !== 'sea');
      } else {
        this.embankmentMesh.visible = (this.currentThemeId !== 'sea');
      }
      return;
    }

    // --- First-time construction logic (Original) ---
    const roadPositions: number[] = [];
    const roadColors: number[] = [];
    const stripePositions: number[] = [];
    const stripeColors: number[] = [];
    const wallPositions: number[] = [];
    const wallColors: number[] = [];
    const embankmentPositions: number[] = [];
    const embankmentColors: number[] = [];
    const footpathPositions: number[] = [];
    const footpathColors: number[] = [];

    for (let i = 0; i < this.pathPoints.length - 1; i++) {
      const a = this.pathPoints[i], b = this.pathPoints[i + 1];
      const aL = { x: a.x - a.rightX * HALF_ROAD, y: a.y, z: a.z - a.rightZ * HALF_ROAD };
      const aR = { x: a.x + a.rightX * HALF_ROAD, y: a.y, z: a.z + a.rightZ * HALF_ROAD };
      const bL = { x: b.x - b.rightX * HALF_ROAD, y: b.y, z: b.z - b.rightZ * HALF_ROAD };
      const bR = { x: b.x + b.rightX * HALF_ROAD, y: b.y, z: b.z + b.rightZ * HALF_ROAD };

      const isEven = i % 2 === 0;
      const asphaltColor = isEven ? colA : colB;

      // Road asphalt surface (two triangles)
      roadPositions.push(aL.x, aL.y, aL.z,   aR.x, aR.y, aR.z,   bR.x, bR.y, bR.z);
      roadPositions.push(aL.x, aL.y, aL.z,   bR.x, bR.y, bR.z,   bL.x, bL.y, bL.z);
      for (let k = 0; k < 6; k++) {
        roadColors.push(asphaltColor.r, asphaltColor.g, asphaltColor.b);
      }

      // Center dashed road stripe
      if (isEven) {
        const stripeWidth = 0.35;
        const aCL = { x: a.x - a.rightX * stripeWidth, y: a.y + 0.02, z: a.z - a.rightZ * stripeWidth };
        const aCR = { x: a.x + a.rightX * stripeWidth, y: a.y + 0.02, z: a.z + a.rightZ * stripeWidth };
        const bCL = { x: b.x - b.rightX * stripeWidth, y: b.y + 0.02, z: b.z - b.rightZ * stripeWidth };
        const bCR = { x: b.x + b.rightX * stripeWidth, y: b.y + 0.02, z: b.z + b.rightZ * stripeWidth };

        stripePositions.push(aCL.x, aCL.y, aCL.z,   aCR.x, aCR.y, aCR.z,   bCR.x, bCR.y, bCR.z);
        stripePositions.push(aCL.x, aCL.y, aCL.z,   bCR.x, bCR.y, bCR.z,   bCL.x, bCL.y, bCL.z);
        for (let k = 0; k < 6; k++) {
          stripeColors.push(sColor.r, sColor.g, sColor.b);
        }
      }

      // Safety side barriers (rumble walls)
      const wallColor = (i % 6 < 3) ? wColorA : wColorB;
      const wallH = 0.6;
      [-1, 1].forEach(side => {
        const ea = side < 0 ? aL : aR;
        const eb = side < 0 ? bL : bR;
        const eaTop = { x: ea.x, y: ea.y + wallH, z: ea.z };
        const ebTop = { x: eb.x, y: eb.y + wallH, z: eb.z };

        wallPositions.push(ea.x, ea.y, ea.z,   eb.x, eb.y, eb.z,   ebTop.x, ebTop.y, ebTop.z);
        wallPositions.push(ea.x, ea.y, ea.z,   ebTop.x, ebTop.y, ebTop.z,   eaTop.x, eaTop.y, eaTop.z);
        for (let k = 0; k < 6; k++) {
          wallColors.push(wallColor.r, wallColor.g, wallColor.b);
        }
      });

      // --- Realistic 3D Footpath / Sidewalk on both sides ---
      const curbH = 0.16; // 16cm raised curb height
      const curbW = 0.28; // curb top width
      const walkW = 1.72; // pavement walkway width

      const aL_curbIn = { x: a.x - a.rightX * HALF_ROAD, y: a.y + curbH, z: a.z - a.rightZ * HALF_ROAD };
      const aL_curbOut = { x: a.x - a.rightX * (HALF_ROAD + curbW), y: a.y + curbH, z: a.z - a.rightZ * (HALF_ROAD + curbW) };
      const aL_walkOut = { x: a.x - a.rightX * (HALF_ROAD + curbW + walkW), y: a.y + curbH, z: a.z - a.rightZ * (HALF_ROAD + curbW + walkW) };
      const aL_walkDrop = { x: a.x - a.rightX * (HALF_ROAD + curbW + walkW), y: a.y - 0.05, z: a.z - a.rightZ * (HALF_ROAD + curbW + walkW) };

      const bL_curbIn = { x: b.x - b.rightX * HALF_ROAD, y: b.y + curbH, z: b.z - b.rightZ * HALF_ROAD };
      const bL_curbOut = { x: b.x - b.rightX * (HALF_ROAD + curbW), y: b.y + curbH, z: b.z - b.rightZ * (HALF_ROAD + curbW) };
      const bL_walkOut = { x: b.x - b.rightX * (HALF_ROAD + curbW + walkW), y: b.y + curbH, z: b.z - b.rightZ * (HALF_ROAD + curbW + walkW) };
      const bL_walkDrop = { x: b.x - b.rightX * (HALF_ROAD + curbW + walkW), y: b.y - 0.05, z: b.z - b.rightZ * (HALF_ROAD + curbW + walkW) };

      const aR_curbIn = { x: a.x + a.rightX * HALF_ROAD, y: a.y + curbH, z: a.z + a.rightZ * HALF_ROAD };
      const aR_curbOut = { x: a.x + a.rightX * (HALF_ROAD + curbW), y: a.y + curbH, z: a.z + a.rightZ * (HALF_ROAD + curbW) };
      const aR_walkOut = { x: a.x + a.rightX * (HALF_ROAD + curbW + walkW), y: a.y + curbH, z: a.z + a.rightZ * (HALF_ROAD + curbW + walkW) };
      const aR_walkDrop = { x: a.x + a.rightX * (HALF_ROAD + curbW + walkW), y: a.y - 0.05, z: a.z + a.rightZ * (HALF_ROAD + curbW + walkW) };

      const bR_curbIn = { x: b.x + b.rightX * HALF_ROAD, y: b.y + curbH, z: b.z + b.rightZ * HALF_ROAD };
      const bR_curbOut = { x: b.x + b.rightX * (HALF_ROAD + curbW), y: b.y + curbH, z: b.z + b.rightZ * (HALF_ROAD + curbW) };
      const bR_walkOut = { x: b.x + b.rightX * (HALF_ROAD + curbW + walkW), y: b.y + curbH, z: b.z + b.rightZ * (HALF_ROAD + curbW + walkW) };
      const bR_walkDrop = { x: b.x + b.rightX * (HALF_ROAD + curbW + walkW), y: b.y - 0.05, z: b.z + b.rightZ * (HALF_ROAD + curbW + walkW) };

      const curbColor = (i % 2 === 0) ? new THREE.Color(0xb2b9c5) : new THREE.Color(0x9ca3b0);
      const tileColor = (i % 3 === 0) ? new THREE.Color(0x818998) : (i % 2 === 0 ? new THREE.Color(0xc0c7d4) : new THREE.Color(0xb2b9c8));
      const dropColor = new THREE.Color(0x656d7a);

      // Left Sidewalk
      footpathPositions.push(aL.x, aL.y, aL.z,   aL_curbIn.x, aL_curbIn.y, aL_curbIn.z,   bL_curbIn.x, bL_curbIn.y, bL_curbIn.z);
      footpathPositions.push(aL.x, aL.y, aL.z,   bL_curbIn.x, bL_curbIn.y, bL_curbIn.z,   bL.x, bL.y, bL.z);
      for (let k = 0; k < 6; k++) footpathColors.push(curbColor.r, curbColor.g, curbColor.b);

      footpathPositions.push(aL_curbIn.x, aL_curbIn.y, aL_curbIn.z,   aL_curbOut.x, aL_curbOut.y, aL_curbOut.z,   bL_curbOut.x, bL_curbOut.y, bL_curbOut.z);
      footpathPositions.push(aL_curbIn.x, aL_curbIn.y, aL_curbIn.z,   bL_curbOut.x, bL_curbOut.y, bL_curbOut.z,   bL_curbIn.x, bL_curbIn.y, bL_curbIn.z);
      for (let k = 0; k < 6; k++) footpathColors.push(curbColor.r, curbColor.g, curbColor.b);

      footpathPositions.push(aL_curbOut.x, aL_curbOut.y, aL_curbOut.z,   aL_walkOut.x, aL_walkOut.y, aL_walkOut.z,   bL_walkOut.x, bL_walkOut.y, bL_walkOut.z);
      footpathPositions.push(aL_curbOut.x, aL_curbOut.y, aL_curbOut.z,   bL_walkOut.x, bL_walkOut.y, bL_walkOut.z,   bL_curbOut.x, bL_curbOut.y, bL_curbOut.z);
      for (let k = 0; k < 6; k++) footpathColors.push(tileColor.r, tileColor.g, tileColor.b);

      footpathPositions.push(aL_walkOut.x, aL_walkOut.y, aL_walkOut.z,   aL_walkDrop.x, aL_walkDrop.y, aL_walkDrop.z,   bL_walkDrop.x, bL_walkDrop.y, bL_walkDrop.z);
      footpathPositions.push(aL_walkOut.x, aL_walkOut.y, aL_walkOut.z,   bL_walkDrop.x, bL_walkDrop.y, bL_walkDrop.z,   bL_walkOut.x, bL_walkOut.y, bL_walkOut.z);
      for (let k = 0; k < 6; k++) footpathColors.push(dropColor.r, dropColor.g, dropColor.b);

      // Right Sidewalk
      footpathPositions.push(aR.x, aR.y, aR.z,   bR_curbIn.x, bR_curbIn.y, bR_curbIn.z,   aR_curbIn.x, aR_curbIn.y, aR_curbIn.z);
      footpathPositions.push(aR.x, aR.y, aR.z,   bR.x, bR.y, bR.z,   bR_curbIn.x, bR_curbIn.y, bR_curbIn.z);
      for (let k = 0; k < 6; k++) footpathColors.push(curbColor.r, curbColor.g, curbColor.b);

      footpathPositions.push(aR_curbIn.x, aR_curbIn.y, aR_curbIn.z,   bR_curbOut.x, bR_curbOut.y, bR_curbOut.z,   aR_curbOut.x, aR_curbOut.y, aR_curbOut.z);
      footpathPositions.push(aR_curbIn.x, aR_curbIn.y, aR_curbIn.z,   bR_curbIn.x, bR_curbIn.y, bR_curbIn.z,   bR_curbOut.x, bR_curbOut.y, bR_curbOut.z);
      for (let k = 0; k < 6; k++) footpathColors.push(curbColor.r, curbColor.g, curbColor.b);

      footpathPositions.push(aR_curbOut.x, aR_curbOut.y, aR_curbOut.z,   bR_walkOut.x, bR_walkOut.y, bR_walkOut.z,   aR_walkOut.x, aR_walkOut.y, aR_walkOut.z);
      footpathPositions.push(aR_curbOut.x, aR_curbOut.y, aR_curbOut.z,   bR_curbOut.x, bR_curbOut.y, bR_curbOut.z,   bR_walkOut.x, bR_walkOut.y, bR_walkOut.z);
      for (let k = 0; k < 6; k++) footpathColors.push(tileColor.r, tileColor.g, tileColor.b);

      footpathPositions.push(aR_walkOut.x, aR_walkOut.y, aR_walkOut.z,   bR_walkDrop.x, bR_walkDrop.y, bR_walkDrop.z,   aR_walkDrop.x, aR_walkDrop.y, aR_walkDrop.z);
      footpathPositions.push(aR_walkOut.x, aR_walkOut.y, aR_walkOut.z,   bR_walkOut.x, bR_walkOut.y, bR_walkOut.z,   bR_walkDrop.x, bR_walkDrop.y, bR_walkDrop.z);
      for (let k = 0; k < 6; k++) footpathColors.push(dropColor.r, dropColor.g, dropColor.b);

      // Earth embankment (terrain shoulder support) to ground level y = -0.1
      // We generate this unconditionally so it's always ready for weather switches
      const aL_sh = { x: a.x - a.rightX * (HALF_ROAD + 2.0), y: a.y - 0.1, z: a.z - a.rightZ * (HALF_ROAD + 2.0) };
      const aR_sh = { x: a.x + a.rightX * (HALF_ROAD + 2.0), y: a.y - 0.1, z: a.z + a.rightZ * (HALF_ROAD + 2.0) };
      const bL_sh = { x: b.x - b.rightX * (HALF_ROAD + 2.0), y: b.y - 0.1, z: b.z - b.rightZ * (HALF_ROAD + 2.0) };
      const bR_sh = { x: b.x + b.rightX * (HALF_ROAD + 2.0), y: b.y - 0.1, z: b.z + b.rightZ * (HALF_ROAD + 2.0) };

      const aSlopeW = 15.0 + a.y * 1.8;
      const bSlopeW = 15.0 + b.y * 1.8;

      const aL_out = { x: a.x - a.rightX * (HALF_ROAD + aSlopeW), y: -0.1, z: a.z - a.rightZ * (HALF_ROAD + aSlopeW) };
      const aR_out = { x: a.x + a.rightX * (HALF_ROAD + aSlopeW), y: -0.1, z: a.z + a.rightZ * (HALF_ROAD + aSlopeW) };
      const bL_out = { x: b.x - b.rightX * (HALF_ROAD + bSlopeW), y: -0.1, z: b.z - b.rightZ * (HALF_ROAD + bSlopeW) };
      const bR_out = { x: b.x + b.rightX * (HALF_ROAD + bSlopeW), y: -0.1, z: b.z + b.rightZ * (HALF_ROAD + bSlopeW) };

      const buildGroundCol = new THREE.Color(theme.groundColor);
      const innerColor = buildGroundCol.clone().multiplyScalar(0.7); 
      const outerColor = buildGroundCol; 

      // 1. Left flat shoulder
      embankmentPositions.push(
        aL.x, aL.y - 0.05, aL.z,
        aL_sh.x, aL_sh.y, aL_sh.z,
        bL_sh.x, bL_sh.y, bL_sh.z
      );
      embankmentPositions.push(
        aL.x, aL.y - 0.05, aL.z,
        bL_sh.x, bL_sh.y, bL_sh.z,
        bL.x, bL.y - 0.05, bL.z
      );
      for (let k = 0; k < 6; k++) {
        embankmentColors.push(innerColor.r, innerColor.g, innerColor.b);
      }

      // 2. Left dynamic slope to ground level
      embankmentPositions.push(
        aL_sh.x, aL_sh.y, aL_sh.z,
        aL_out.x, aL_out.y, aL_out.z,
        bL_out.x, bL_out.y, bL_out.z
      );
      embankmentPositions.push(
        aL_sh.x, aL_sh.y, aL_sh.z,
        bL_out.x, bL_out.y, bL_out.z,
        bL_sh.x, bL_sh.y, bL_sh.z
      );
      embankmentColors.push(
        innerColor.r, innerColor.g, innerColor.b,
        outerColor.r, outerColor.g, outerColor.b,
        outerColor.r, outerColor.g, outerColor.b,

        innerColor.r, innerColor.g, innerColor.b,
        outerColor.r, outerColor.g, outerColor.b,
        innerColor.r, innerColor.g, innerColor.b
      );

      // 3. Right flat shoulder
      embankmentPositions.push(
        aR.x, aR.y - 0.05, aR.z,
        bR_sh.x, bR_sh.y, bR_sh.z,
        aR_sh.x, aR_sh.y, aR_sh.z
      );
      embankmentPositions.push(
        aR.x, aR.y - 0.05, aR.z,
        bR.x, bR.y - 0.05, bR.z,
        bR_sh.x, bR_sh.y, bR_sh.z
      );
      for (let k = 0; k < 6; k++) {
        embankmentColors.push(innerColor.r, innerColor.g, innerColor.b);
      }

      // 4. Right dynamic slope to ground level
      embankmentPositions.push(
        aR_sh.x, aR_sh.y, aR_sh.z,
        bR_out.x, bR_out.y, bR_out.z,
        aR_out.x, aR_out.y, aR_out.z
      );
      embankmentPositions.push(
        aR_sh.x, aR_sh.y, aR_sh.z,
        bR_sh.x, bR_sh.y, bR_sh.z,
        bR_out.x, bR_out.y, bR_out.z
      );
      embankmentColors.push(
        innerColor.r, innerColor.g, innerColor.b,
        outerColor.r, outerColor.g, outerColor.b,
        outerColor.r, outerColor.g, outerColor.b,

        innerColor.r, innerColor.g, innerColor.b,
        innerColor.r, innerColor.g, innerColor.b,
        outerColor.r, outerColor.g, outerColor.b
      );
    }

    const isDarkOrWet = ['night', 'rain', 'storm', 'snow'].includes(this.currentThemeId);

    const createMesh = (positions: number[], colors: number[], depthWrite = true, isRoad = false) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      const mat = new THREE.MeshPhongMaterial({
        vertexColors: true,
        depthWrite,
        shininess: isRoad ? (isDarkOrWet ? 85 : 15) : 20,
        specular: isRoad ? (isDarkOrWet ? 0x777777 : 0x111111) : 0x222222
      });
      return new THREE.Mesh(geo, mat);
    };

    this.roadMesh = createMesh(roadPositions, roadColors, true, true);
    this.stripeMesh = createMesh(stripePositions, stripeColors, false, false);
    this.wallMesh = createMesh(wallPositions, wallColors, true, true);
    this.footpathMesh = createMesh(footpathPositions, footpathColors, true, false);

    this.scene.add(this.roadMesh);
    this.scene.add(this.stripeMesh);
    this.scene.add(this.wallMesh);
    this.scene.add(this.footpathMesh);

    if (embankmentPositions.length > 0) {
      this.embankmentMesh = createMesh(embankmentPositions, embankmentColors, true, false);
      this.scene.add(this.embankmentMesh);
      this.embankmentMesh.visible = (this.currentThemeId !== 'sea');
    }
  }

  private buildScenery() {
    // Recreate or reuse the group
    if (this.sceneryGroup) {
      this.scene.remove(this.sceneryGroup);
      this.sceneryGroup.traverse((child: any) => {
        if (child instanceof THREE.Mesh) {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach((m: any) => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        }
      });
    }

    this.sceneryGroup = new THREE.Group();
    this.scene.add(this.sceneryGroup);
    this.beaconElements = [];

    // Fast reset on theme change without blocking WebGL disposal loops
    if (this.scenerySpawns && this.scenerySpawns.length > 0) {
      for (let i = 0; i < this.scenerySpawns.length; i++) {
        const s = this.scenerySpawns[i];
        s.mesh = null;
        s._cachedMesh = null;
      }
      this.updateScenerySlidingWindow(true);
      return;
    }

    this.scenerySpawns = [];

    // 1. Streetlights (every 8 segments along the entire track)
    const streetlightSpacing = 8;
    for (let sIdx = 0; sIdx < this.pathPoints.length; sIdx += streetlightSpacing) {
      const p = this.pathPoints[sIdx];
      const dist = sIdx * SEG_LEN;
      if (dist < 25.0) continue;
      [-1, 1].forEach(side => {
        const distFromCenter = HALF_ROAD + 0.9;
        const localX = side * distFromCenter;
        const x = p.x + p.rightX * localX;
        const z = p.z + p.rightZ * localX;
        this.scenerySpawns.push({
          type: 'streetlight',
          x,
          y: p.y,
          z,
          yaw: p.yaw,
          side,
          distance: dist,
          mesh: null
        });
      });
    }

    // 2. Tunnel Arches (every 2 segments, except start/finish)
    for (let i = 0; i < this.pathPoints.length; i += 2) {
      const p = this.pathPoints[i];
      const dist = i * SEG_LEN;
      if (dist < 25.0 || dist > TOTAL_TRACK_LEN - 25.0) continue;
      this.scenerySpawns.push({
        type: 'tunnel_arch',
        x: p.x,
        y: p.y,
        z: p.z,
        yaw: p.yaw,
        side: 0,
        distance: dist,
        extra: { index: i },
        mesh: null
      });
    }

    // 3. Bridge segments and towers
    const TOWER_SPACING = 12;
    for (let i = 0; i < this.pathPoints.length; i++) {
      const p = this.pathPoints[i];
      const dist = i * SEG_LEN;
      this.scenerySpawns.push({
        type: 'bridge_segment',
        x: p.x,
        y: p.y,
        z: p.z,
        yaw: p.yaw,
        side: 0,
        distance: dist,
        extra: { index: i },
        mesh: null
      });

      if (i % TOWER_SPACING === 0) {
        this.scenerySpawns.push({
          type: 'bridge_tower',
          x: p.x,
          y: p.y,
          z: p.z,
          yaw: p.yaw,
          side: 0,
          distance: dist,
          extra: { index: i },
          mesh: null
        });
      }
    }

    // 4. Mountains (small and big on both sides) - Spawned every 6 segments for grand visual depth
    const mountainSpacing = 6;
    for (let mIdx = 4; mIdx < this.pathPoints.length - 4; mIdx += mountainSpacing) {
      [-1, 1].forEach(side => {
        const segmentOffset = Math.floor(Math.sin(mIdx * 1.7) * 2);
        const targetIdx = Math.max(0, Math.min(this.pathPoints.length - 1, mIdx + segmentOffset));
        const pTarget = this.pathPoints[targetIdx];
        const actualDist = targetIdx * SEG_LEN;

        // Large Grand Background Mountains
        const bigLateralDistance = 75 + Math.abs(Math.sin(targetIdx * 2.3)) * 45;
        const bigX = pTarget.x + pTarget.rightX * side * bigLateralDistance;
        const bigZ = pTarget.z + pTarget.rightZ * side * bigLateralDistance;
        const bigRadius = 35 + Math.abs(Math.sin(targetIdx * 3.1)) * 25;
        const bigHeight = bigRadius * (0.6 + Math.abs(Math.cos(targetIdx * 1.9)) * 0.5);

        this.scenerySpawns.push({
          type: 'mountain',
          x: bigX,
          y: pTarget.y - 1.5,
          z: bigZ,
          yaw: pTarget.yaw,
          side,
          distance: actualDist,
          extra: {
            radius: bigRadius,
            height: bigHeight,
            index: targetIdx
          },
          mesh: null
        });

        // Small Midground Foothills/Hills
        const smallLateralDistance = 35 + Math.abs(Math.cos(targetIdx * 1.7)) * 20;
        const smallX = pTarget.x + pTarget.rightX * side * smallLateralDistance;
        const smallZ = pTarget.z + pTarget.rightZ * side * smallLateralDistance;
        const smallRadius = 15 + Math.abs(Math.cos(targetIdx * 2.9)) * 12;
        const smallHeight = smallRadius * (0.5 + Math.abs(Math.sin(targetIdx * 1.3)) * 0.45);

        this.scenerySpawns.push({
          type: 'mountain',
          x: smallX,
          y: pTarget.y - 0.8,
          z: smallZ,
          yaw: pTarget.yaw + 0.4,
          side,
          distance: actualDist + 5,
          extra: {
            radius: smallRadius,
            height: smallHeight,
            index: targetIdx + 100
          },
          mesh: null
        });
      });
    }

    // 5. Buildings (city skyscrapers)
    const buildingSpacing = 8;
    for (let bIdx = 2; bIdx < this.pathPoints.length - 2; bIdx += buildingSpacing) {
      [-1, 1].forEach(side => {
        const segmentOffset = Math.floor(Math.sin(bIdx * 2.1) * 2);
        const targetIdx = Math.max(0, Math.min(this.pathPoints.length - 1, bIdx + segmentOffset));
        const pTarget = this.pathPoints[targetIdx];
        const actualDist = targetIdx * SEG_LEN;

        const lateralDistance = 18 + Math.abs(Math.sin(targetIdx * 1.3)) * 14;
        const localX = side * lateralDistance;
        const x = pTarget.x + pTarget.rightX * localX;
        const z = pTarget.z + pTarget.rightZ * localX;

        const width = 8 + Math.abs(Math.sin(targetIdx * 3.7)) * 8;
        const depth = 8 + Math.abs(Math.cos(targetIdx * 2.9)) * 8;
        const height = 18 + Math.abs(Math.sin(targetIdx * 4.3)) * 32;

        this.scenerySpawns.push({
          type: 'building',
          x,
          y: pTarget.y - 0.2,
          z,
          yaw: pTarget.yaw + (Math.sin(targetIdx * 1.5) * 0.1),
          side,
          distance: actualDist,
          extra: {
            width,
            height,
            depth,
            index: targetIdx
          },
          mesh: null
        });
      });
    }

    // 6. Natural Scenery Vegetation
    const naturalSpacing = 4;
    for (let idx = 3; idx < this.pathPoints.length - 3; idx += naturalSpacing) {
      [-1, 1].forEach(side => {
        const p = this.pathPoints[idx];
        const dist = idx * SEG_LEN;

        const clusterCount = 1 + (idx % 3);
        for (let c = 0; c < clusterCount; c++) {
          const lateralOffset = 15 + Math.sin(idx * 2.3 + c * 1.1) * 8;
          const longitudinalOffset = (Math.cos(idx * 1.7 + c * 1.9) * 0.4) * SEG_LEN;

          const x = p.x + p.rightX * side * lateralOffset;
          const z = p.z + p.rightZ * side * lateralOffset;

          this.scenerySpawns.push({
            type: 'scenery_vegetation',
            x,
            y: p.y - 0.1,
            z,
            yaw: Math.sin(idx * 3.1 + c) * Math.PI,
            side,
            distance: dist + longitudinalOffset,
            extra: {
              scale: 0.85 + Math.abs(Math.sin(idx * 4.1 + c)) * 0.45,
              index: idx + c
            },
            mesh: null
          });
        }
      });
    }

    // Force an immediate sliding window update at start
    this.updateScenerySlidingWindow(true);
  }

  private createSceneryMesh(spawn: any): THREE.Group | THREE.Mesh {
    const themeId = this.currentThemeId;

    // 1. Theme-specific visibility guards
    if (spawn.type === 'tunnel_arch') {
      if (themeId !== 'tunnel') return new THREE.Group();
    }
    if (spawn.type === 'bridge_segment' || spawn.type === 'bridge_tower') {
      if (themeId !== 'sea') return new THREE.Group();
    }
    if (spawn.type === 'building') {
      const isUrban = ['day', 'sunset', 'night', 'rain', 'storm', 'tunnel', 'cyberpunk', 'sci_fi'].includes(themeId);
      if (!isUrban || themeId === 'sea') return new THREE.Group();
    }
    if (spawn.type === 'scenery_vegetation') {
      const isNatural = ['forest', 'jungle', 'snow', 'sand', 'rain', 'day', 'sunset', 'night', 'storm', 'autumn', 'aurora', 'volcano', 'cherry', 'canyon', 'twilight', 'glacier', 'oasis'].includes(themeId);
      if (!isNatural) return new THREE.Group();
    }

    // 2. Map scenery_vegetation to activeType
    let activeType = spawn.type;
    if (spawn.type === 'scenery_vegetation') {
      const idx = spawn.extra?.index || 0;
      if (themeId === 'sand' || themeId === 'canyon') {
        activeType = (idx % 4 === 0) ? 'rock' : 'cactus';
      } else if (themeId === 'jungle' || themeId === 'sea' || themeId === 'oasis') {
        activeType = (idx % 4 === 0) ? 'bush' : 'palm';
      } else if (themeId === 'forest' || themeId === 'aurora' || themeId === 'twilight' || themeId === 'glacier') {
        activeType = (idx % 4 === 0) ? 'rock_height' : 'pine';
      } else if (themeId === 'snow') {
        activeType = (idx % 4 === 0) ? 'rock' : 'pine';
      } else { // day, rain, sunset, night, storm, autumn, cherry, volcano
        activeType = (idx % 4 === 0) ? 'bush' : 'standard_tree';
      }
    }

    let trunkMat = new THREE.MeshLambertMaterial({ color: 0x5b4028 });
    let leafMat = new THREE.MeshLambertMaterial({ color: 0x2f7a3d });
    let rockMat = new THREE.MeshLambertMaterial({ color: 0x8a8a8a });

    if (themeId === 'snow') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x3d352e });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x245229 });
      rockMat = new THREE.MeshLambertMaterial({ color: 0xa0aab5 });
    } else if (themeId === 'forest') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x422d1b });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x143b18 });
      rockMat = new THREE.MeshLambertMaterial({ color: 0x595d52 });
    } else if (themeId === 'jungle' || themeId === 'sea' || themeId === 'oasis') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x261a0f });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x066e13 });
      rockMat = new THREE.MeshLambertMaterial({ color: 0x485244 });
    } else if (themeId === 'sand' || themeId === 'canyon') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x6e523b }); 
      leafMat = new THREE.MeshLambertMaterial({ color: 0x2c4c1a }); 
      rockMat = new THREE.MeshLambertMaterial({ color: 0xbd8d5c }); 
    } else if (themeId === 'autumn') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x3d2314 });
      leafMat = new THREE.MeshLambertMaterial({ color: 0xdb6b14 }); // Maple orange-red foliage
      rockMat = new THREE.MeshLambertMaterial({ color: 0x6e503b });
    } else if (themeId === 'cherry') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x47222e });
      leafMat = new THREE.MeshLambertMaterial({ color: 0xf783ac }); // Vibrant sakura pink
      rockMat = new THREE.MeshLambertMaterial({ color: 0x9e7b89 });
    } else if (themeId === 'aurora') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x1b2e2b });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x00d294 }); // Emerald polar glow
      rockMat = new THREE.MeshLambertMaterial({ color: 0x1a403b });
    } else if (themeId === 'volcano') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x1c0f0f });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x361616 }); // Charred dark ember
      rockMat = new THREE.MeshLambertMaterial({ color: 0x5e201d });
    } else if (themeId === 'twilight') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x28193d });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x7b2cbf }); // Deep twilight violet
      rockMat = new THREE.MeshLambertMaterial({ color: 0x3c235e });
    } else if (themeId === 'glacier') {
      trunkMat = new THREE.MeshLambertMaterial({ color: 0x1f363b });
      leafMat = new THREE.MeshLambertMaterial({ color: 0x48cae4 }); // Frosted ice blue
      rockMat = new THREE.MeshLambertMaterial({ color: 0x23525e });
    }

    if (activeType === 'cactus') {
      const cactusGroup = new THREE.Group();
      cactusGroup.position.set(spawn.x, spawn.y, spawn.z);
      
      const mainBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.5, 6), leafMat);
      mainBody.position.y = 1.25;
      cactusGroup.add(mainBody);

      const arm1 = new THREE.Group();
      arm1.position.set(0.4, 1.1, 0);
      const segmentH1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.5, 5), leafMat);
      segmentH1.rotation.z = Math.PI / 2;
      const segmentV1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.0, 5), leafMat);
      segmentV1.position.set(0.25, 0.4, 0);
      arm1.add(segmentH1, segmentV1);
      cactusGroup.add(arm1);

      const arm2 = new THREE.Group();
      arm2.position.set(-0.4, 1.5, 0);
      const segmentH2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.5, 5), leafMat);
      segmentH2.rotation.z = -Math.PI / 2;
      const segmentV2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.9, 5), leafMat);
      segmentV2.position.set(-0.25, 0.35, 0);
      arm2.add(segmentH2, segmentV2);
      cactusGroup.add(arm2);

      return cactusGroup;
    } else if (activeType === 'rock') {
      if (themeId === 'sea') {
        const reefGroup = new THREE.Group();
        const island = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 0.8, 6), new THREE.MeshLambertMaterial({ color: 0xdfca9c }));
        island.position.y = -0.3;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), rockMat);
        rock.position.set(0, 0.2, 0);
        reefGroup.add(island, rock);
        reefGroup.position.set(spawn.x, spawn.y + 0.3, spawn.z);
        return reefGroup;
      } else if (themeId === 'snow') {
        const rockAndSnow = new THREE.Group();
        rockAndSnow.position.set(spawn.x, spawn.y, spawn.z);
        
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + Math.random() * 0.8, 0), rockMat);
        rock.position.set(0, 0.4, 0);
        
        const snowCap = new THREE.Mesh(new THREE.SphereGeometry(1.0, 6, 5), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        snowCap.position.set(0, 0.9, 0);
        snowCap.scale.set(1.1, 0.38, 1.1);

        rockAndSnow.add(rock, snowCap);
        return rockAndSnow;
      } else {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.9 + (spawn.extra?.randomScale ? spawn.extra.randomScale - 0.9 : Math.random() * 0.8), 0), rockMat);
        rock.position.set(spawn.x, spawn.y + 0.4, spawn.z);
        rock.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        return rock;
      }
    } else if (activeType === 'rock_height') {
      const rockHeight = spawn.extra?.rockHeight || 2.5;
      const rock = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.8, rockHeight, 5), rockMat);
      rock.position.set(spawn.x, spawn.y + rockHeight / 2, spawn.z);
      rock.rotation.set(Math.random() * 0.2, Math.random() * 3, Math.random() * 0.2);
      return rock;
    } else if (activeType === 'palm') {
      const palmGroup = new THREE.Group();
      if (spawn.extra?.isIsland) {
        const island = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.2, 1.2, 8), new THREE.MeshLambertMaterial({ color: 0xdfca9c }));
        island.position.y = -0.4;
        palmGroup.add(island);
        palmGroup.position.set(spawn.x, spawn.y + 0.4, spawn.z);
      } else {
        palmGroup.position.set(spawn.x, spawn.y, spawn.z);
      }

      const trunkHeight = spawn.extra?.trunkHeight || 5.0;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, trunkHeight, 6), trunkMat);
      trunk.position.y = trunkHeight / 2;
      trunk.rotation.z = (Math.random() - 0.5) * 0.22; 
      palmGroup.add(trunk);

      const frondGeo = new THREE.BoxGeometry(2.4, 0.08, 0.6);
      frondGeo.translate(1.2, 0, 0); 
      for (let f = 0; f < 6; f++) {
        const frond = new THREE.Mesh(frondGeo, leafMat);
        frond.position.set(0, trunkHeight, 0);
        frond.rotation.y = (f * Math.PI) / 3 + Math.random() * 0.2;
        frond.rotation.z = -0.22 - Math.random() * 0.15; 
        palmGroup.add(frond);
      }

      return palmGroup;
    } else if (activeType === 'bush') {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 + Math.random() * 1.1, 1), leafMat);
      bush.position.set(spawn.x, spawn.y + 0.6, spawn.z);
      return bush;
    } else if (activeType === 'pine') {
      const pineGroup = new THREE.Group();
      pineGroup.position.set(spawn.x, spawn.y, spawn.z);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 2.5, 6), trunkMat);
      trunk.position.y = 1.25;
      pineGroup.add(trunk);

      for (let tier = 0; tier < 3; tier++) {
        const tierHeight = 1.4 - tier * 0.25;
        const tierRadius = 2.0 - tier * 0.5;
        const leafTier = new THREE.Mesh(new THREE.ConeGeometry(tierRadius, tierHeight, 6), leafMat);
        leafTier.position.set(0, 1.8 + tier * 1.0, 0);
        pineGroup.add(leafTier);

        const snowcap = new THREE.Mesh(new THREE.ConeGeometry(tierRadius + 0.08, 0.4, 6), new THREE.MeshLambertMaterial({ color: 0xffffff }));
        snowcap.position.set(0, 1.8 + tier * 1.0 + tierHeight / 2 - 0.1, 0);
        pineGroup.add(snowcap);
      }

      return pineGroup;
    } else if (activeType === 'standard_tree') {
      const treeGroup = new THREE.Group();
      treeGroup.position.set(spawn.x, spawn.y, spawn.z);

      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 3, 6), trunkMat);
      trunk.position.y = 1.5;
      treeGroup.add(trunk);
      
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(2.2, 7, 6), leafMat);
      leaf.position.y = 4.2;
      treeGroup.add(leaf);

      return treeGroup;
    } else if (activeType === 'mountain') {
      const mountainGroup = new THREE.Group();
      mountainGroup.position.set(spawn.x, spawn.y, spawn.z);

      const radius = spawn.extra?.radius || 30;
      const height = spawn.extra?.height || 20;
      const index = spawn.extra?.index || 0;

      // Define beautiful shades of green / theme-appropriate colors
      let mainGreen = 0x224c18;    // Deep rich forest/mountain green
      let secondaryGreen = 0x3d6e2c; // Lighter sun-lit grass/pine green
      let detailGreen = 0x183413;     // Dark shadow green for depth
      let rockGrey = 0x5a5f57;        // Grayish brown for rocky peak outcrop

      if (themeId === 'rain') {
        mainGreen = 0x1d3a16;
        secondaryGreen = 0x2b5421;
        detailGreen = 0x12240e;
      } else if (themeId === 'forest') {
        mainGreen = 0x143511;
        secondaryGreen = 0x1e4a19;
        detailGreen = 0x091f07;
      } else if (themeId === 'jungle') {
        mainGreen = 0x073f08;
        secondaryGreen = 0x0e5d0f;
        detailGreen = 0x032304;
      } else if (themeId === 'sand') {
        mainGreen = 0xbda07d;      // Warm sandy rock
        secondaryGreen = 0xd1b897; // Light sunlit sand
        detailGreen = 0x9c7f5c;    // Shadow sandstone
        rockGrey = 0x755d43;
      } else if (themeId === 'snow') {
        mainGreen = 0xccd5de;      // Frosty mountain grey-blue
        secondaryGreen = 0xf2f5f8; // Brilliant white snowcap
        detailGreen = 0x9cb0c2;    // Deep glacial ice shadow
        rockGrey = 0x4a5563;
      } else if (themeId === 'autumn') {
        mainGreen = 0x823b12;      // Maple autumn ridge
        secondaryGreen = 0xa34e18;
        detailGreen = 0x5e2a0c;
        rockGrey = 0x472e1e;
      } else if (themeId === 'cherry') {
        mainGreen = 0x6e2c45;      // Sakura blossom hill
        secondaryGreen = 0x8a3b59;
        detailGreen = 0x4a1b2d;
        rockGrey = 0x5c424d;
      } else if (themeId === 'canyon') {
        mainGreen = 0x99381c;      // Terracotta red canyon rock
        secondaryGreen = 0xb54626;
        detailGreen = 0x70240f;
        rockGrey = 0x59281a;
      } else if (themeId === 'volcano') {
        mainGreen = 0x2e0e0e;      // Dark volcanic obsidian mountain
        secondaryGreen = 0x4a1818;
        detailGreen = 0x1c0707;
        rockGrey = 0x5e1d1d;
      } else if (themeId === 'aurora' || themeId === 'glacier') {
        mainGreen = 0x18424a;      // Glacial ice peak
        secondaryGreen = 0x29636e;
        detailGreen = 0x0f2b30;
        rockGrey = 0x3d737e;
      } else if (themeId === 'twilight') {
        mainGreen = 0x25143a;      // Lavender dusk mountain
        secondaryGreen = 0x381f54;
        detailGreen = 0x150a24;
        rockGrey = 0x482d69;
      } else if (themeId === 'cyberpunk' || themeId === 'sci_fi') {
        mainGreen = 0x130a2a;      // Cyber synthwave peak
        secondaryGreen = 0x211245;
        detailGreen = 0x0b051a;
        rockGrey = 0x382068;
      } else if (themeId === 'oasis') {
        mainGreen = 0x1d593d;      // Tropical oasis palm hill
        secondaryGreen = 0x2b7d57;
        detailGreen = 0x123b28;
        rockGrey = 0x45634e;
      } else if (['night', 'sunset', 'storm', 'tunnel'].includes(themeId)) {
        mainGreen = 0x121720;      // Dark mystical background hills
        secondaryGreen = 0x1a2230; // Deep slate
        detailGreen = 0x0a0d13;    // Midnight shadows
        rockGrey = 0x252e3c;
      }

      const mainMat = new THREE.MeshLambertMaterial({ color: mainGreen, flatShading: true });
      const secMat = new THREE.MeshLambertMaterial({ color: secondaryGreen, flatShading: true });
      const detailMat = new THREE.MeshLambertMaterial({ color: detailGreen, flatShading: true });
      const rockMat = new THREE.MeshLambertMaterial({ color: rockGrey, flatShading: true });

      // 1. Primary Peak with Jittered vertices for organic rocky/earthy appearance
      const mainGeo = new THREE.ConeGeometry(radius, height, 7, 4);
      const posAttr = mainGeo.attributes.position;
      for (let j = 0; j < posAttr.count; j++) {
        const vx = posAttr.getX(j);
        const vy = posAttr.getY(j);
        const vz = posAttr.getZ(j);

        // Jitter vertices that are not the exact tip (top) of the cone to make it realistic and rugged
        if (vy < height / 2 - 0.5) {
          const angle = Math.atan2(vz, vx);
          // Noise formula based on height and angle
          const noise = (Math.sin(vy * 0.4) * Math.cos(angle * 3) + Math.sin(angle * 5) * 0.25) * (radius * 0.12);
          posAttr.setX(j, vx + Math.cos(angle) * noise);
          posAttr.setZ(j, vz + Math.sin(angle) * noise);
        }
      }
      mainGeo.computeVertexNormals();

      const mainPeak = new THREE.Mesh(mainGeo, mainMat);
      mainPeak.position.y = height / 2;
      mountainGroup.add(mainPeak);

      // 2. Secondary Shoulder/Foothill Peak 1 (offset to one side)
      const subRadius1 = radius * 0.65;
      const subHeight1 = height * 0.7;
      const subGeo1 = new THREE.ConeGeometry(subRadius1, subHeight1, 6, 3);
      const posAttr1 = subGeo1.attributes.position;
      for (let j = 0; j < posAttr1.count; j++) {
        const vx = posAttr1.getX(j);
        const vy = posAttr1.getY(j);
        const vz = posAttr1.getZ(j);
        if (vy < subHeight1 / 2 - 0.5) {
          const angle = Math.atan2(vz, vx);
          const noise = (Math.sin(vy * 0.5) * Math.cos(angle * 2.5) + Math.sin(angle * 4) * 0.2) * (subRadius1 * 0.1);
          posAttr1.setX(j, vx + Math.cos(angle) * noise);
          posAttr1.setZ(j, vz + Math.sin(angle) * noise);
        }
      }
      subGeo1.computeVertexNormals();

      const subPeak1 = new THREE.Mesh(subGeo1, secMat);
      // Place it offset, overlapping with the main peak
      const offsetX1 = radius * 0.45 * Math.sin(index * 1.5);
      const offsetZ1 = radius * 0.45 * Math.cos(index * 1.5);
      subPeak1.position.set(offsetX1, subHeight1 / 2, offsetZ1);
      mountainGroup.add(subPeak1);

      // 3. Secondary Shoulder/Foothill Peak 2 (opposite side)
      const subRadius2 = radius * 0.45;
      const subHeight2 = height * 0.55;
      const subGeo2 = new THREE.ConeGeometry(subRadius2, subHeight2, 5, 2);
      const posAttr2 = subGeo2.attributes.position;
      for (let j = 0; j < posAttr2.count; j++) {
        const vx = posAttr2.getX(j);
        const vy = posAttr2.getY(j);
        const vz = posAttr2.getZ(j);
        if (vy < subHeight2 / 2 - 0.5) {
          const angle = Math.atan2(vz, vx);
          const noise = (Math.sin(vy * 0.6) * Math.cos(angle * 2) + Math.sin(angle * 3) * 0.15) * (subRadius2 * 0.08);
          posAttr2.setX(j, vx + Math.cos(angle) * noise);
          posAttr2.setZ(j, vz + Math.sin(angle) * noise);
        }
      }
      subGeo2.computeVertexNormals();

      const subPeak2 = new THREE.Mesh(subGeo2, detailMat);
      const offsetX2 = -radius * 0.5 * Math.sin(index * 1.5);
      const offsetZ2 = -radius * 0.5 * Math.cos(index * 1.5);
      subPeak2.position.set(offsetX2, subHeight2 / 2, offsetZ2);
      mountainGroup.add(subPeak2);

      // 4. Rocky peak/outcrop at the very top of the main mountain to make it look realistic
      const peakOutcropGeo = new THREE.DodecahedronGeometry(radius * 0.12, 0);
      const peakOutcrop = new THREE.Mesh(peakOutcropGeo, rockMat);
      peakOutcrop.position.set(0, height - (radius * 0.05), 0);
      peakOutcrop.rotation.set(Math.random(), Math.random(), Math.random());
      mountainGroup.add(peakOutcrop);

      // 5. Add a few beautiful pine trees scattered on the lower slopes for magnificent 3D realism!
      const treeCount = 4 + (index % 4);
      for (let t = 0; t < treeCount; t++) {
        const angle = (t * Math.PI * 2) / treeCount + (index * 0.5);
        // Place on the outer perimeter of the mountain
        const treeDist = radius * (0.65 + Math.random() * 0.25);
        const tx = Math.cos(angle) * treeDist;
        const tz = Math.sin(angle) * treeDist;
        
        // Approximate height of the mountain slope at this distance
        const ty = height * (1 - (treeDist / radius)) + 0.1;

        const tree = new THREE.Group();
        tree.position.set(tx, ty, tz);

        // Tiny pine trunk
        const trunkH = 0.8 + Math.random() * 0.6;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, trunkH, 4), trunkMat);
        trunk.position.y = trunkH / 2;
        tree.add(trunk);

        // Tiny pine needles
        const needlesH = 1.2 + Math.random() * 0.8;
        const needlesR = 0.5 + Math.random() * 0.3;
        const needles = new THREE.Mesh(new THREE.ConeGeometry(needlesR, needlesH, 4), secMat);
        needles.position.y = trunkH + needlesH / 2 - 0.1;
        tree.add(needles);

        mountainGroup.add(tree);
      }

      return mountainGroup;
    } else if (activeType === 'building') {
      const buildingGroup = new THREE.Group();
      buildingGroup.position.set(spawn.x, spawn.y, spawn.z);

      const width = spawn.extra?.width || 12;
      const height = spawn.extra?.height || 30;
      const depth = spawn.extra?.depth || 12;
      const idx = spawn.extra?.index || 0;

      // Select style deterministically based on index
      const styleType = idx % 4; 

      // Define standard materials based on style and theme
      let bodyColor = 0x222630; // default dark slate
      let emissiveColor = 0xffe070; // warm glowing windows by default

      if (themeId === 'night') {
        emissiveColor = idx % 2 === 0 ? 0x00f0ff : 0xff00bb; // cyber neon cyan & pink
      } else if (themeId === 'sunset') {
        emissiveColor = 0xff5a00; // sunset orange
      } else if (themeId === 'storm') {
        emissiveColor = 0x9d00ff; // storm purple
      }

      // styleType definitions
      let bodyMat: THREE.Material;
      if (styleType === 0) {
        // 1. Sleek corporate glass & metal
        bodyColor = themeId === 'night' ? 0x11131a : 0x2d3446;
        bodyMat = new THREE.MeshStandardMaterial({
          color: bodyColor,
          metalness: 0.8,
          roughness: 0.15,
        });
      } else if (styleType === 1) {
        // 2. High-tech cyber skyscraper with structural framing
        bodyColor = 0x1a1a1a;
        bodyMat = new THREE.MeshStandardMaterial({
          color: bodyColor,
          metalness: 0.9,
          roughness: 0.2,
        });
      } else if (styleType === 2) {
        // 3. Brutalist warm brick / concrete architecture
        bodyColor = idx % 2 === 0 ? 0x82665a : 0x4d515a;
        bodyMat = new THREE.MeshLambertMaterial({ color: bodyColor });
      } else {
        // 4. Elegant golden glass palace
        bodyColor = 0xbd923c;
        bodyMat = new THREE.MeshStandardMaterial({
          color: bodyColor,
          metalness: 0.7,
          roughness: 0.1,
        });
      }

      // Create main building body
      const bodyGeo = new THREE.BoxGeometry(width, height, depth);
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.position.y = height / 2;
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      buildingGroup.add(bodyMesh);

      // Create structural wireframe or framing for extra realism on Style 1
      if (styleType === 1) {
        const frameGeo = new THREE.BoxGeometry(width + 0.15, height + 0.15, depth + 0.15);
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0x2e3540,
          wireframe: true
        });
        const frameMesh = new THREE.Mesh(frameGeo, frameMat);
        frameMesh.position.y = height / 2;
        buildingGroup.add(frameMesh);
      }

      // Add a decorative roof structure (heli-pad, antennas, or spire)
      if (height > 25) {
        const roofGroup = new THREE.Group();
        roofGroup.position.y = height;

        if (idx % 3 === 0) {
          // Helipad ring
          const heliGeo = new THREE.CylinderGeometry(width * 0.35, width * 0.35, 0.4, 8);
          const heliMat = new THREE.MeshStandardMaterial({ color: 0x33353b });
          const helipad = new THREE.Mesh(heliGeo, heliMat);
          helipad.position.y = 0.2;
          roofGroup.add(helipad);
          
          // Tiny landing light beacon
          const beaconGeo = new THREE.SphereGeometry(0.18, 4, 4);
          const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
          const beacon = new THREE.Mesh(beaconGeo, beaconMat);
          beacon.position.y = 0.55;
          roofGroup.add(beacon);
        } else if (idx % 3 === 1) {
          // Dual communication antennas
          [-1, 1].forEach(antSide => {
            const antGeo = new THREE.CylinderGeometry(0.04, 0.08, 4.0 + (idx % 4), 4);
            const antMat = new THREE.MeshStandardMaterial({ color: 0x8a8a8a, metalness: 0.8 });
            const antenna = new THREE.Mesh(antGeo, antMat);
            antenna.position.set(antSide * (width * 0.22), 2.0, 0);
            roofGroup.add(antenna);

            // Red flashing light on top of antenna
            const tipGeo = new THREE.SphereGeometry(0.12, 4, 4);
            const tipMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
            const tip = new THREE.Mesh(tipGeo, tipMat);
            tip.position.set(antSide * (width * 0.22), 4.0 + (idx % 4), 0);
            roofGroup.add(tip);
          });
        } else {
          // Architectural spire obelisk
          const spireGeo = new THREE.ConeGeometry(0.4, 7.0, 4);
          const spireMat = new THREE.MeshStandardMaterial({ color: 0xccd3e0, metalness: 0.9 });
          const spire = new THREE.Mesh(spireGeo, spireMat);
          spire.position.y = 3.5;
          roofGroup.add(spire);

          // Glowing tip
          const tipGeo = new THREE.SphereGeometry(0.15, 4, 4);
          const tipMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
          const tip = new THREE.Mesh(tipGeo, tipMat);
          tip.position.y = 7.0;
          roofGroup.add(tip);
        }

        buildingGroup.add(roofGroup);
      }

      // Add a grid of glowing windows on all 4 sides for realistic city atmosphere!
      const isNightOrDark = ['night', 'sunset', 'storm', 'rain', 'tunnel'].includes(themeId);
      const winRows = Math.floor(height / 3.5);
      const winColsW = Math.floor(width / 2.5);
      const winColsD = Math.floor(depth / 2.5);

      if (winRows > 1) {
        const winMatActive = new THREE.MeshBasicMaterial({ color: emissiveColor });
        const winMatInactive = new THREE.MeshBasicMaterial({ color: 0x1a1a24 }); // unlit black glass

        const winW = 0.5;
        const winH = 0.8;

        // Loop rows & columns to add window planes
        for (let r = 1; r < winRows; r++) {
          const winY = (r * 3.5) + (1.0); // vertical position

          // Front & Back faces (along Width)
          for (let c = 0; c < winColsW; c++) {
            const relX = -width / 2 + (c + 0.5) * (width / winColsW);
            
            // Randomly decide if window is lit
            const isLit = isNightOrDark ? (Math.sin(r * 2.3 + c * 3.7 + idx) > -0.55) : (Math.sin(r * 1.3 + c * 2.7) > 0.65);
            const activeMat = isLit ? winMatActive : winMatInactive;

            // Front face window
            const winFront = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), activeMat);
            winFront.position.set(relX, winY, depth / 2 + 0.04);
            buildingGroup.add(winFront);

            // Back face window
            const winBack = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), activeMat);
            winBack.position.set(relX, winY, -depth / 2 - 0.04);
            winBack.rotation.y = Math.PI;
            buildingGroup.add(winBack);
          }

          // Left & Right faces (along Depth)
          for (let c = 0; c < winColsD; c++) {
            const relZ = -depth / 2 + (c + 0.5) * (depth / winColsD);
            const isLit = isNightOrDark ? (Math.sin(r * 3.3 + c * 1.7 + idx * 2) > -0.55) : (Math.sin(r * 2.3 + c * 1.7) > 0.65);
            const activeMat = isLit ? winMatActive : winMatInactive;

            // Right face window
            const winRight = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), activeMat);
            winRight.position.set(width / 2 + 0.04, winY, relZ);
            winRight.rotation.y = Math.PI / 2;
            buildingGroup.add(winRight);

            // Left face window
            const winLeft = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), activeMat);
            winLeft.position.set(-width / 2 - 0.04, winY, relZ);
            winLeft.rotation.y = -Math.PI / 2;
            buildingGroup.add(winLeft);
          }
        }
      }

      return buildingGroup;
    } else if (activeType === 'streetlight') {
      const isSeaBridge = (themeId as string) === 'sea';
      const poleColor = isSeaBridge ? 0xC0362C : 0x222630;
      const fixtureColor = isSeaBridge ? 0xC0362C : 0x14161b;

      const poleMat = new THREE.MeshStandardMaterial({ color: poleColor, metalness: 0.75, roughness: 0.25 });
      const fixtureMat = new THREE.MeshStandardMaterial({ color: fixtureColor, metalness: 0.6, roughness: 0.35 });
      
      let bulbColor = 0xffea75; 
      let activeGlow = ['night', 'sunset', 'forest', 'storm', 'rain', 'sand', 'jungle', 'snow'].includes(themeId) || isSeaBridge;
      
      if (themeId === 'night') {
        bulbColor = 0x00f0ff; 
      } else if (themeId === 'sunset') {
        bulbColor = 0xff00ff; 
      } else if (themeId === 'jungle') {
        bulbColor = 0x10f391; 
      } else if (themeId === 'storm') {
        bulbColor = 0xff0055; 
      } else if (themeId === 'snow') {
        bulbColor = 0xffaa44; 
      } else if (themeId === 'sand') {
        bulbColor = 0xff5a00; 
      } else if (themeId === 'forest') {
        bulbColor = 0xffea75; 
      } else if (isSeaBridge) {
        bulbColor = 0xffaa44; // warm amber sodium glow
      } else {
        bulbColor = 0xfff2c0; 
      }

      const activeBulbMat = activeGlow 
        ? new THREE.MeshBasicMaterial({ color: bulbColor })
        : new THREE.MeshStandardMaterial({ color: 0x666666, roughness: 0.6 });

      const streetlightGroup = new THREE.Group();
      streetlightGroup.position.set(spawn.x, spawn.y, spawn.z);
      streetlightGroup.rotation.y = -spawn.yaw;
      
      // 1. Vertical Pole
      const poleH = 5.2;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, poleH, 5), poleMat);
      pole.position.y = poleH / 2;
      streetlightGroup.add(pole);
      
      // 2. Arm extending over the road
      const armL = 1.4;
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, armL, 5), poleMat);
      arm.rotation.z = spawn.side * Math.PI / 3;
      arm.position.set(-spawn.side * 0.48, poleH - 0.25, 0);
      streetlightGroup.add(arm);
      
      // 3. Fixture head
      const fixture = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.55), fixtureMat);
      fixture.position.set(-spawn.side * 1.0, poleH - 0.7, 0);
      streetlightGroup.add(fixture);
      
      // 4. Light bulb
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), activeBulbMat);
      bulb.position.set(-spawn.side * 1.0, poleH - 0.78, 0);
      streetlightGroup.add(bulb);
      
      // 5. SpotLight
      if (activeGlow) {
        const intensity = (themeId === 'night' || themeId === 'sunset') ? 22.0 : 9.0;
        const distance = (themeId === 'night' || themeId === 'sunset') ? 32 : 24;
        const angle = (themeId === 'night' || themeId === 'sunset') ? Math.PI / 2.6 : Math.PI / 3.2;
        const lightSource = new THREE.SpotLight(bulbColor, intensity, distance, angle, 0.75, 1.0);
        lightSource.position.set(-spawn.side * 1.0, poleH - 0.9, 0);
        
        const targetObj = new THREE.Object3D();
        targetObj.position.set(-spawn.side * 2.5, 0, 0);
        streetlightGroup.add(targetObj);
        lightSource.target = targetObj;
        
        streetlightGroup.add(lightSource);
      }

      return streetlightGroup;
    } else if (activeType === 'tunnel_arch') {
      const archMat = rockMat;
      const lightMat = new THREE.MeshBasicMaterial({ color: 0xffcc33 });
      const i = spawn.extra?.index || 0;

      const pillarW = 0.9;
      const pillarH = 7.5;
      const roadClearance = HALF_ROAD + 0.3; 

      const archGroup = new THREE.Group();
      archGroup.position.set(spawn.x, spawn.y, spawn.z);
      archGroup.rotation.y = -spawn.yaw;

      // Left Pillar
      const leftPill = new THREE.Mesh(new THREE.BoxGeometry(pillarW, pillarH, 1.2), archMat);
      leftPill.position.set(-roadClearance, pillarH / 2 - 0.2, 0);
      archGroup.add(leftPill);

      // Right Pillar
      const rightPill = new THREE.Mesh(new THREE.BoxGeometry(pillarW, pillarH, 1.2), archMat);
      rightPill.position.set(roadClearance, pillarH / 2 - 0.2, 0);
      archGroup.add(rightPill);

      // Ceiling arch/roof beam spanning over the road
      const roofSpan = roadClearance * 2 + pillarW;
      const ceiling = new THREE.Mesh(new THREE.BoxGeometry(roofSpan, 1.0, 1.2), archMat);
      ceiling.position.set(0, pillarH - 0.2, 0);
      archGroup.add(ceiling);

      // Tunnel roof panels linking arches slightly to give a partial enclosure feel
      const leftRoofAngled = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.4, 1.2), archMat);
      leftRoofAngled.position.set(-roadClearance + 1.2, pillarH - 1.0, 0);
      leftRoofAngled.rotation.z = -0.45;
      archGroup.add(leftRoofAngled);

      const rightRoofAngled = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.4, 1.2), archMat);
      rightRoofAngled.position.set(roadClearance - 1.2, pillarH - 1.0, 0);
      rightRoofAngled.rotation.z = 0.45;
      archGroup.add(rightRoofAngled);

      // Overhead lamp light in the center of the ceiling
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.18, 0.6), lightMat);
      lamp.position.set(0, pillarH - 0.75, 0);
      archGroup.add(lamp);

      // Add a real SpotLight source pointing downwards
      if (i % 5 === 0) {
        const tunnelLight = new THREE.SpotLight(0xffcc33, 8.5, 20, Math.PI / 3.2, 0.45, 1.2);
        tunnelLight.position.set(0, pillarH - 1.1, 0);
        
        const targetObj = new THREE.Object3D();
        targetObj.position.set(0, 0, 0);
        archGroup.add(targetObj);
        tunnelLight.target = targetObj;
        
        archGroup.add(tunnelLight);
      }

      // Add warning lightbars on both sides
      const warningLMat = new THREE.MeshBasicMaterial({ color: 0xff0055 }); 
      const warningRMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff }); 
      
      const stripeWidth = 0.08;
      const stripeH = 3.2;
      
      const neonL = new THREE.Mesh(new THREE.BoxGeometry(stripeWidth, stripeH, 0.12), warningLMat);
      neonL.position.set(-roadClearance + 0.46, pillarH / 2 - 0.5, 0.62);
      archGroup.add(neonL);
      
      const neonR = new THREE.Mesh(new THREE.BoxGeometry(stripeWidth, stripeH, 0.12), warningRMat);
      neonR.position.set(roadClearance - 0.46, pillarH / 2 - 0.5, 0.62);
      archGroup.add(neonR);

      // Small decorative safety stripe on bottom of pillars
      const baseMat = new THREE.MeshLambertMaterial({ color: 0xccaa00 }); 
      const stripeL = new THREE.Mesh(new THREE.BoxGeometry(pillarW + 0.04, 0.8, 1.24), baseMat);
      stripeL.position.set(-roadClearance, 0.4, 0);
      archGroup.add(stripeL);

      const stripeR = new THREE.Mesh(new THREE.BoxGeometry(pillarW + 0.04, 0.8, 1.24), baseMat);
      stripeR.position.set(roadClearance, 0.4, 0);
      archGroup.add(stripeR);

      return archGroup;
    } else if (activeType === 'bridge_tower') {
      const towerGroup = new THREE.Group();
      towerGroup.position.set(spawn.x, spawn.y, spawn.z);
      towerGroup.rotation.y = -spawn.yaw;

      const orangeRed = 0xC0362C; // Golden Gate international orange
      const concreteGrey = 0x8c8d8f;

      const steelMat = new THREE.MeshStandardMaterial({
        color: orangeRed,
        metalness: 0.7,
        roughness: 0.3
      });
      const concreteMat = new THREE.MeshStandardMaterial({
        color: concreteGrey,
        roughness: 0.8
      });

      const w = HALF_ROAD + 1.2;

      // 1. Create left and right columns with tiered/stepped Art Deco column sections
      [-1, 1].forEach(side => {
        const colX = side * w;

        // Deep subsurface concrete foundation footing (extending from ground level y = -0.1 downwards into the earth)
        const footingH = 10.0;
        const footingRelY = -0.1 - spawn.y - footingH / 2;
        const footing = new THREE.Mesh(new THREE.BoxGeometry(4.8, footingH, 4.8), concreteMat);
        footing.position.set(colX, footingRelY, 0);
        towerGroup.add(footing);

        // Solid Art Deco concrete plinth pedestal resting beautifully on the grass ground (at absolute y = -0.1)
        const pedestalH = 3.0;
        const pedestalRelY = -0.1 - spawn.y + pedestalH / 2;
        const pedestal = new THREE.Mesh(new THREE.BoxGeometry(4.8, pedestalH, 4.8), concreteMat);
        pedestal.position.set(colX, pedestalRelY, 0);
        towerGroup.add(pedestal);

        // Lower steel column extending from the top of the pedestal to the road level (y = 0)
        const lowColH = Math.max(1.0, spawn.y + 0.1 - pedestalH);
        const lowColRelY = -spawn.y - 0.1 + pedestalH + lowColH / 2;
        const lowCol = new THREE.Mesh(new THREE.BoxGeometry(2.4, lowColH, 2.8), steelMat);
        lowCol.position.set(colX, lowColRelY, 0);
        towerGroup.add(lowCol);

        // Tier 1 Shaft (road level y=0 to y=15.0)
        const tier1H = 15.0;
        const col1 = new THREE.Mesh(new THREE.BoxGeometry(1.8, tier1H, 2.2), steelMat);
        col1.position.set(colX, tier1H / 2, 0);
        towerGroup.add(col1);

        // Tier 2 Shaft (y=15.0 to y=30.0)
        const tier2H = 15.0;
        const col2 = new THREE.Mesh(new THREE.BoxGeometry(1.4, tier2H, 1.8), steelMat);
        col2.position.set(colX, 15.0 + tier2H / 2, 0);
        towerGroup.add(col2);

        // Tier 3 Shaft (y=30.0 to y=45.0)
        const tier3H = 15.0;
        const col3 = new THREE.Mesh(new THREE.BoxGeometry(1.0, tier3H, 1.4), steelMat);
        col3.position.set(colX, 30.0 + tier3H / 2, 0);
        towerGroup.add(col3);

        // Stepped Art Deco Crown Spire / Crest (topmost sections)
        const crown1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.6, 1.5), steelMat);
        crown1.position.set(colX, 45.0 + 0.8, 0);
        towerGroup.add(crown1);

        const crown2 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 1.1), steelMat);
        crown2.position.set(colX, 45.0 + 1.6 + 0.6, 0);
        towerGroup.add(crown2);

        const crown3 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.7), steelMat);
        crown3.position.set(colX, 45.0 + 1.6 + 1.2 + 0.4, 0);
        towerGroup.add(crown3);

        // Red flashing aviation warning beacon light at top
        const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff0000 }));
        beacon.position.set(colX, 45.0 + 1.6 + 1.2 + 0.8 + 0.15, 0);
        beacon.name = "tower_beacon";
        towerGroup.add(beacon);

        const beaconLight = new THREE.PointLight(0xff0000, 4.0, 15);
        beaconLight.position.copy(beacon.position);
        beaconLight.name = "beacon_light";
        towerGroup.add(beaconLight);

        this.beaconElements.push({ light: beaconLight, mesh: beacon });
      });

      // Helper to generate iconic Golden Gate hollow portal struts (window pane design)
      const createPortalStrut = (yPos: number, height: number, depth: number) => {
        const strut = new THREE.Group();
        strut.position.y = yPos;

        // Top plate
        const top = new THREE.Mesh(new THREE.BoxGeometry(w * 2, 0.35, depth), steelMat);
        top.position.y = height / 2 - 0.175;
        strut.add(top);

        // Bottom plate
        const bottom = new THREE.Mesh(new THREE.BoxGeometry(w * 2, 0.35, depth), steelMat);
        bottom.position.y = -height / 2 + 0.175;
        strut.add(bottom);

        // Side attachments
        const sideW = 0.3;
        const left = new THREE.Mesh(new THREE.BoxGeometry(sideW, height, depth - 0.05), steelMat);
        left.position.x = -w + sideW / 2;
        strut.add(left);

        const right = new THREE.Mesh(new THREE.BoxGeometry(sideW, height, depth - 0.05), steelMat);
        right.position.x = w - sideW / 2;
        strut.add(right);

        // 3 Vertical struts to partition it into 4 hollow rectangular window panels
        for (let j = 0; j < 3; j++) {
          const divX = -w + ((w * 2) / 4) * (j + 1);
          const divider = new THREE.Mesh(new THREE.BoxGeometry(0.25, height - 0.7, depth - 0.1), steelMat);
          divider.position.x = divX;
          strut.add(divider);
        }

        return strut;
      };

      // 2. Add iconic horizontal struts at key levels
      // Under-road tie-beam
      const strutUnder = new THREE.Mesh(new THREE.BoxGeometry(w * 2, 1.0, 1.4), steelMat);
      strutUnder.position.set(0, -2.5, 0);
      towerGroup.add(strutUnder);

      // Low strut above road (at y = 8.5, height = 3.2)
      towerGroup.add(createPortalStrut(8.5, 3.2, 1.4));

      // Middle strut (at y = 22.5, height = 2.6)
      towerGroup.add(createPortalStrut(22.5, 2.6, 1.2));

      // High strut (at y = 37.5, height = 2.0)
      towerGroup.add(createPortalStrut(37.5, 2.0, 1.0));

      // Topmost horizontal brace (at y = 44.2, height = 1.2)
      const topBrace = new THREE.Mesh(new THREE.BoxGeometry(w * 2 - 0.8, 0.8, 0.8), steelMat);
      topBrace.position.set(0, 44.2, 0);
      towerGroup.add(topBrace);

      return towerGroup;
    } else if (activeType === 'bridge_segment') {
      const segmentGroup = new THREE.Group();
      
      const orangeRed = 0xC0362C; // Golden Gate international orange
      const concreteGrey = 0x8c8d8f;

      const steelMat = new THREE.MeshStandardMaterial({
        color: orangeRed,
        metalness: 0.7,
        roughness: 0.3
      });
      const cableMat = new THREE.MeshStandardMaterial({
        color: orangeRed,
        metalness: 0.8,
        roughness: 0.25
      });
      const wireMat = new THREE.MeshStandardMaterial({
        color: 0x999999, // shiny steel wires
        metalness: 0.9,
        roughness: 0.15
      });
      const concreteMat = new THREE.MeshStandardMaterial({
        color: concreteGrey,
        roughness: 0.8
      });

      const i = spawn.extra?.index || 0;
      const p = this.pathPoints[i];
      const b = this.pathPoints[i + 1] || p;

      const w = HALF_ROAD + 1.2;

      // Suspension cable heights based on our new H_MAX = 45.0, H_MIN = 1.8 curve
      const H_MAX = 45.0;
      const H_MIN = 1.8;
      const TOWER_SPACING = 12;
      const i_prev = Math.floor(i / TOWER_SPACING) * TOWER_SPACING;
      
      const t_curr = (i - i_prev) / TOWER_SPACING;
      const t_next = ((i + 1) - i_prev) / TOWER_SPACING;

      const h_curr = H_MIN + (H_MAX - H_MIN) * Math.pow(2.0 * t_curr - 1.0, 2);
      const h_next = H_MIN + (H_MAX - H_MIN) * Math.pow(2.0 * t_next - 1.0, 2);

      // Vector positions
      const p_pos = new THREE.Vector3(p.x, p.y, p.z);
      const b_pos = new THREE.Vector3(b.x, b.y, b.z);

      const p_right = new THREE.Vector3(p.rightX, 0, p.rightZ);
      const b_right = new THREE.Vector3(b.rightX, 0, b.rightZ);

      // Main cable start and end points
      const L_start = p_pos.clone().addScaledVector(p_right, -w).add(new THREE.Vector3(0, h_curr, 0));
      const L_end = b_pos.clone().addScaledVector(b_right, -w).add(new THREE.Vector3(0, h_next, 0));

      const R_start = p_pos.clone().addScaledVector(p_right, w).add(new THREE.Vector3(0, h_curr, 0));
      const R_end = b_pos.clone().addScaledVector(b_right, w).add(new THREE.Vector3(0, h_next, 0));

      const createCylinderBetweenPoints = (p1: THREE.Vector3, p2: THREE.Vector3, radius: number, material: THREE.Material) => {
        const direction = new THREE.Vector3().subVectors(p2, p1);
        const length = direction.length();
        const geom = new THREE.CylinderGeometry(radius, radius, length, 6);
        const mesh = new THREE.Mesh(geom, material);
        const midpoint = new THREE.Vector3().copy(p1).add(direction.clone().multiplyScalar(0.5));
        mesh.position.copy(midpoint);
        
        const alignAxis = new THREE.Vector3(0, 1, 0);
        mesh.quaternion.setFromUnitVectors(alignAxis, direction.normalize());
        return mesh;
      };

      // 1. Draw Left & Right Main Cables (thicker and smoother)
      segmentGroup.add(createCylinderBetweenPoints(L_start, L_end, 0.18, cableMat));
      segmentGroup.add(createCylinderBetweenPoints(R_start, R_end, 0.18, cableMat));

      // 2. Draw multiple vertical suspenders/hangers per segment with glowing cable lights
      const HANGERS_PER_SEGMENT = 4;
      for (let s = 0; s < HANGERS_PER_SEGMENT; s++) {
        const fraction = s / HANGERS_PER_SEGMENT;
        const t_sub = t_curr + fraction * (t_next - t_curr);
        const h_sub = H_MIN + (H_MAX - H_MIN) * Math.pow(2.0 * t_sub - 1.0, 2);

        if (h_sub > 0.4) {
          const sub_p = p_pos.clone().lerp(b_pos, fraction);
          const sub_right = p_right.clone().lerp(b_right, fraction).normalize();

          [-w, w].forEach(sideOffset => {
            const roadPoint = sub_p.clone().addScaledVector(sub_right, sideOffset);
            const cablePoint = roadPoint.clone().add(new THREE.Vector3(0, h_sub, 0));

            const hanger = createCylinderBetweenPoints(roadPoint, cablePoint, 0.025, wireMat);
            segmentGroup.add(hanger);

            // Add glowing amber/yellow decorative cable lights on top of each suspender along the main cable!
            const lightColor = 0xffea75; // beautiful glowing warm golden-amber light
            const lightSphere = new THREE.Mesh(
              new THREE.SphereGeometry(0.08, 4, 4),
              new THREE.MeshBasicMaterial({ color: lightColor })
            );
            lightSphere.position.copy(cablePoint);
            segmentGroup.add(lightSphere);
          });
        }
      }

      // 3. Stiffening under-deck steel truss structure (Warren truss pattern & Side Truss Webbing)
      const LU_start = p_pos.clone().addScaledVector(p_right, -HALF_ROAD).add(new THREE.Vector3(0, -0.4, 0));
      const LU_end = b_pos.clone().addScaledVector(b_right, -HALF_ROAD).add(new THREE.Vector3(0, -0.4, 0));
      const RU_start = p_pos.clone().addScaledVector(p_right, HALF_ROAD).add(new THREE.Vector3(0, -0.4, 0));
      const RU_end = b_pos.clone().addScaledVector(b_right, HALF_ROAD).add(new THREE.Vector3(0, -0.4, 0));

      // Longitudinal truss chords (under road)
      segmentGroup.add(createCylinderBetweenPoints(LU_start, LU_end, 0.22, steelMat));
      segmentGroup.add(createCylinderBetweenPoints(RU_start, RU_end, 0.22, steelMat));

      // Side Truss Webbing on left and right edges (giving structural realism and depth)
      const L_chord_start = p_pos.clone().addScaledVector(p_right, -HALF_ROAD).add(new THREE.Vector3(0, -0.05, 0));
      const L_chord_end = b_pos.clone().addScaledVector(b_right, -HALF_ROAD).add(new THREE.Vector3(0, -0.05, 0));
      const R_chord_start = p_pos.clone().addScaledVector(p_right, HALF_ROAD).add(new THREE.Vector3(0, -0.05, 0));
      const R_chord_end = b_pos.clone().addScaledVector(b_right, HALF_ROAD).add(new THREE.Vector3(0, -0.05, 0));

      const TRUSS_DIVISIONS = 4;
      for (let sb = 0; sb <= TRUSS_DIVISIONS; sb++) {
        const fr = sb / TRUSS_DIVISIONS;
        const lp_bottom = LU_start.clone().lerp(LU_end, fr);
        const lp_top = L_chord_start.clone().lerp(L_chord_end, fr);
        segmentGroup.add(createCylinderBetweenPoints(lp_bottom, lp_top, 0.08, steelMat));

        const rp_bottom = RU_start.clone().lerp(RU_end, fr);
        const rp_top = R_chord_start.clone().lerp(R_chord_end, fr);
        segmentGroup.add(createCylinderBetweenPoints(rp_bottom, rp_top, 0.08, steelMat));

        if (sb < TRUSS_DIVISIONS) {
          const fr_next = (sb + 1) / TRUSS_DIVISIONS;
          const lp_bottom_next = LU_start.clone().lerp(LU_end, fr_next);
          const lp_top_next = L_chord_start.clone().lerp(L_chord_end, fr_next);

          segmentGroup.add(createCylinderBetweenPoints(lp_bottom, lp_top_next, 0.06, steelMat));
          segmentGroup.add(createCylinderBetweenPoints(lp_top, lp_bottom_next, 0.06, steelMat));

          const rp_bottom_next = RU_start.clone().lerp(RU_end, fr_next);
          const rp_top_next = R_chord_start.clone().lerp(R_chord_end, fr_next);

          segmentGroup.add(createCylinderBetweenPoints(rp_bottom, rp_top_next, 0.06, steelMat));
          segmentGroup.add(createCylinderBetweenPoints(rp_top, rp_bottom_next, 0.06, steelMat));
        }
      }

      // Cross floor-beams (every sub-segment)
      const SUB_BEAMS = 3;
      for (let sb = 0; sb <= SUB_BEAMS; sb++) {
        const fr = sb / SUB_BEAMS;
        const lp = LU_start.clone().lerp(LU_end, fr);
        const rp = RU_start.clone().lerp(RU_end, fr);
        segmentGroup.add(createCylinderBetweenPoints(lp, rp, 0.14, steelMat));
      }

      // Diagonal X-bracing truss under the road
      segmentGroup.add(createCylinderBetweenPoints(LU_start, RU_end, 0.10, steelMat));
      segmentGroup.add(createCylinderBetweenPoints(RU_start, LU_end, 0.10, steelMat));

      // 4. Handrails and safety fences on the sides of the road
      const fenceH = 1.1;
      const LH_start = p_pos.clone().addScaledVector(p_right, -HALF_ROAD).add(new THREE.Vector3(0, fenceH, 0));
      const LH_end = b_pos.clone().addScaledVector(b_right, -HALF_ROAD).add(new THREE.Vector3(0, fenceH, 0));
      const RH_start = p_pos.clone().addScaledVector(p_right, HALF_ROAD).add(new THREE.Vector3(0, fenceH, 0));
      const RH_end = b_pos.clone().addScaledVector(b_right, HALF_ROAD).add(new THREE.Vector3(0, fenceH, 0));

      // Top Rails
      segmentGroup.add(createCylinderBetweenPoints(LH_start, LH_end, 0.06, steelMat));
      segmentGroup.add(createCylinderBetweenPoints(RH_start, RH_end, 0.06, steelMat));

      // Mid Rails (horizontal cords)
      const LH_mid = p_pos.clone().addScaledVector(p_right, -HALF_ROAD).add(new THREE.Vector3(0, fenceH * 0.5, 0));
      const LH_mid_end = b_pos.clone().addScaledVector(b_right, -HALF_ROAD).add(new THREE.Vector3(0, fenceH * 0.5, 0));
      const RH_mid = p_pos.clone().addScaledVector(p_right, HALF_ROAD).add(new THREE.Vector3(0, fenceH * 0.5, 0));
      const RH_mid_end = b_pos.clone().addScaledVector(b_right, HALF_ROAD).add(new THREE.Vector3(0, fenceH * 0.5, 0));

      segmentGroup.add(createCylinderBetweenPoints(LH_mid, LH_mid_end, 0.04, steelMat));
      segmentGroup.add(createCylinderBetweenPoints(RH_mid, RH_mid_end, 0.04, steelMat));

      // Tightly spaced vertical safety posts
      const POSTS_PER_SEGMENT = 6;
      for (let p_idx = 0; p_idx < POSTS_PER_SEGMENT; p_idx++) {
        const fr = p_idx / POSTS_PER_SEGMENT;
        const sub_p = p_pos.clone().lerp(b_pos, fr);
        const sub_right = p_right.clone().lerp(b_right, fr).normalize();

        [-HALF_ROAD, HALF_ROAD].forEach(sideOffset => {
          const basePoint = sub_p.clone().addScaledVector(sub_right, sideOffset);
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, fenceH, 4), steelMat);
          post.position.copy(basePoint).add(new THREE.Vector3(0, fenceH / 2, 0));
          segmentGroup.add(post);
        });
      }

      // 5. Dynamic concrete support pillars anchoring solid into the grass ground (every 4 segments)
      if (i % 4 === 0) {
        const pillarHeight = p_pos.y + 0.1; // goes from road level (p_pos.y) down to grass ground (-0.1)
        const pillarY = p_pos.y / 2 - 0.05; // centered between road and ground
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, pillarHeight, 8), concreteMat);
        pillar.position.set(p_pos.x, pillarY, p_pos.z);
        segmentGroup.add(pillar);

        const baseH = 2.0;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, baseH, 8), concreteMat);
        base.position.set(p_pos.x, -0.1 + baseH / 2, p_pos.z); // rests exactly on the grass ground (at y = -0.1)
        segmentGroup.add(base);

        // Sub-surface concrete foundation footing
        const footingH = 6.0;
        const footing = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, footingH, 8), concreteMat);
        footing.position.set(p_pos.x, -0.1 - footingH / 2, p_pos.z);
        segmentGroup.add(footing);
      }

      return segmentGroup;
    }

    // fallback
    return new THREE.Group();
  }

  private updateScenerySlidingWindow(force = false) {
    if (!force) {
      this.sceneryFrameCounter++;
      const checkFreq = this.isMobile ? 12 : 8;
      if (this.sceneryFrameCounter % checkFreq !== 0) return;
    }
    const activeDistance = this.isMobile ? 280 : 420;
    const cleanupDistance = this.isMobile ? 340 : 500;

    for (let i = 0; i < this.scenerySpawns.length; i++) {
      const s = this.scenerySpawns[i];
      const distToPlayer = Math.abs(s.distance - this.trackDist);
      const wrappedDist = distToPlayer;

      if (wrappedDist < activeDistance) {
        if (!s.mesh) {
          if (!s._cachedMesh) {
            s._cachedMesh = this.createSceneryMesh(s);
          }
          s.mesh = s._cachedMesh;
          s.mesh.visible = true;
          this.sceneryGroup.add(s.mesh);
        } else {
          s.mesh.visible = true;
        }
      } else if (wrappedDist > cleanupDistance) {
        if (s.mesh) {
          s.mesh.visible = false;
          this.sceneryGroup.remove(s.mesh);
          s.mesh = null;
        }
      }
    }
  }

  private buildSea() {
    if (this.seaMesh && this.seaMaterial) {
      this.seaMesh.visible = (this.currentThemeId === 'sea');
      const theme = THEMES[this.currentThemeId];
      if (theme) {
        this.seaMaterial.uniforms.uDeep.value.setHex(theme.deepWaterColor);
        this.seaMaterial.uniforms.uShallow.value.setHex(theme.shallowWaterColor);
        this.seaMaterial.uniforms.uFogColor.value.setHex(theme.skyColor);
        const sunDir = new THREE.Vector3(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]).normalize();
        this.seaMaterial.uniforms.uSunDir.value.copy(sunDir);
      }
      return;
    }

    const positions: number[] = [];
    const shores: number[] = [];
    const indices: number[] = [];
    const rows = this.pathPoints.length;

    const isSeaTheme = this.currentThemeId === 'sea';
    const drop = isSeaTheme ? 4.5 : SEA_DROP;

    const addSideSea = (side: number) => {
      const startVertex = positions.length / 3;
      for (let r = 0; r < rows; r++) {
        const p = this.pathPoints[r];
        for (let c = 0; c <= SEA_COLS; c++) {
          const t = c / SEA_COLS;
          const dist = HALF_ROAD + t * SEA_WIDTH;
          const x = p.x + p.rightX * side * dist;
          const z = p.z + p.rightZ * side * dist;
          const y = p.y - drop;
          positions.push(x, y, z);
          shores.push(t);
        }
      }
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < SEA_COLS; c++) {
          const a = startVertex + r * (SEA_COLS + 1) + c;
          const b = a + 1;
          const cN = startVertex + (r + 1) * (SEA_COLS + 1) + c;
          const d = cN + 1;
          indices.push(a, b, d, a, d, cN);
        }
      }
    };

    addSideSea(-1);
    addSideSea(1);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('aShore', new THREE.Float32BufferAttribute(shores, 1));
    geo.setIndex(indices);

    const theme = THEMES[this.currentThemeId];
    const sunDir = new THREE.Vector3(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]).normalize();
    const uniforms = {
      uTime: { value: 0 },
      uDeep: { value: new THREE.Color(theme.deepWaterColor) },
      uShallow: { value: new THREE.Color(theme.shallowWaterColor) },
      uFoam: { value: new THREE.Color(0xe9f7fb) },
      uFogColor: { value: new THREE.Color(theme.fogColor) },
      uFogNear: { value: 85.0 },
      uFogFar: { value: 360.0 },
      uSunDir: { value: sunDir }
    };

    this.seaMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SEA_VERT,
      fragmentShader: SEA_FRAG,
      side: THREE.DoubleSide
    });

    this.seaMesh = new THREE.Mesh(geo, this.seaMaterial);
    this.seaMesh.visible = (this.currentThemeId === 'sea');
    this.scene.add(this.seaMesh);
  }

  private buildSplashSprites() {
    const size = 64;
    const cnv = document.createElement('canvas');
    cnv.width = cnv.height = size;
    const ctx = cnv.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.5)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    
    const splashTex = new THREE.CanvasTexture(cnv);

    for (let i = 0; i < this.pathPoints.length; i += 2) {
      const p = this.pathPoints[i];
      [-1, 1].forEach(side => {
        if (Math.random() < 0.45) return;
        
        // Slightly splash onto the edge of tarmac road
        const inward = 0.35 + Math.random() * 0.55;
        const edgeDist = HALF_ROAD - inward;
        const x = p.x + p.rightX * side * edgeDist;
        const z = p.z + p.rightZ * side * edgeDist;
        const y = p.y + 0.05;

        const mat = new THREE.SpriteMaterial({
          map: splashTex,
          transparent: true,
          depthWrite: false,
          color: 0xe6f6fb
        });
        const sprite = new THREE.Sprite(mat);
        sprite.position.set(x, y, z);
        
        const baseScale = 0.9 + Math.random() * 0.8;
        sprite.scale.set(baseScale, baseScale * 0.55, 1);
        
        this.scene.add(sprite);
        this.splashSprites.push({
          sprite,
          phase: Math.random() * Math.PI * 2,
          freq: 1.0 + Math.random() * 0.8,
          baseScale
        });
      });
    }
  }

  private buildPlayerCar() {
    this.playerCarMesh = new THREE.Group();

    const finish = CAR_FINISHES[this.currentCarFinishId];
    this.carBodyMaterial = new THREE.MeshStandardMaterial({
      color: CAR_COLORS[this.currentCarColorId].hex,
      metalness: finish.metalness,
      roughness: finish.roughness
    });
    if (this.currentCarFinishId === 'pearl') {
      this.carBodyMaterial.emissive.setHex(CAR_COLORS[this.currentCarColorId].hex);
      this.carBodyMaterial.emissiveIntensity = 0.25;
    }

    const trimMat = new THREE.MeshStandardMaterial({ color: 0x14161b, metalness: 0.4, roughness: 0.55 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0e1620, metalness: 0.9, roughness: 0.12, transparent: true, opacity: 0.6 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.0, roughness: 0.9 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xc7ccd2, metalness: 1.0, roughness: 0.3 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdceeff, emissiveIntensity: 0.55, metalness: 0.2, roughness: 0.4 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xd21313, emissiveIntensity: 0.55, metalness: 0.2, roughness: 0.4 });

    const GROUND = 0.42; // wheel radius / ride height reference

    // Car Body Base
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.62, 4.05), this.carBodyMaterial);
    lower.position.set(0, GROUND + 0.31, 0);
    this.playerCarMesh.add(lower);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.16, 1.15), this.carBodyMaterial);
    hood.position.set(0, GROUND + 0.62 + 0.08, -1.35);
    hood.rotation.x = 0.09;
    this.playerCarMesh.add(hood);

    const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.14, 0.85), this.carBodyMaterial);
    trunk.position.set(0, GROUND + 0.62 + 0.07, 1.55);
    trunk.rotation.x = -0.06;
    this.playerCarMesh.add(trunk);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 2.0), glassMat);
    cabin.position.set(0, GROUND + 0.62 + 0.25, 0.05);
    this.playerCarMesh.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 1.55), this.carBodyMaterial);
    roof.position.set(0, GROUND + 0.62 + 0.5 + 0.04, 0.0);
    this.playerCarMesh.add(roof);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.5, 0.08), glassMat);
    wind.position.set(0, GROUND + 0.62 + 0.21, -0.98);
    wind.rotation.x = 0.32;
    this.playerCarMesh.add(wind);

    const rearWind = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.46, 0.08), glassMat);
    rearWind.position.set(0, GROUND + 0.62 + 0.19, 1.05);
    rearWind.rotation.x = -0.30;
    this.playerCarMesh.add(rearWind);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.22), trimMat);
    frontBumper.position.set(0, GROUND + 0.17, -2.0);
    this.playerCarMesh.add(frontBumper);

    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.22), trimMat);
    rearBumper.position.set(0, GROUND + 0.17, 2.0);
    this.playerCarMesh.add(rearBumper);

    // Side mirrors
    [-0.98, 0.98].forEach(x => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.28), this.carBodyMaterial);
      m.position.set(x, GROUND + 0.62 + 0.18, -0.75);
      this.playerCarMesh.add(m);
    });

    this.headlightMaterial = headMat;
    this.taillightMaterial = tailMat;
    this.playerHeadlightBeams = [];

    // Glowing headlights with real SpotLight sources for full 3D lighting projection!
    [-0.68, 0.68].forEach((x, idx) => {
      // 3D Realistic Headlight Assembly Group
      const hGroup = new THREE.Group();
      hGroup.position.set(x, GROUND + 0.3, -2.05);

      // 1. Dark Chrome Housing / Bezel backing
      const housingMat = new THREE.MeshStandardMaterial({ color: 0x111318, metalness: 0.95, roughness: 0.15 });
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), housingMat);
      hGroup.add(housing);

      // 2. High-intensity Dual-Projector LED bulbs inside
      [-0.08, 0.08].forEach(dx => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), headMat);
        bulb.position.set(dx, 0, -0.015);
        hGroup.add(bulb);
      });

      // 3. Clear Protective Glass Lens Cover
      const lensMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        roughness: 0.05,
        metalness: 0.9
      });
      const glassLens = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.17, 0.01), lensMat);
      glassLens.position.set(0, 0, -0.041);
      hGroup.add(glassLens);

      this.playerCarMesh.add(hGroup);

      // Create a focused forward-pointing 3D SpotLight (xenon-white high-intensity LED)
      const spotlight = new THREE.SpotLight(0xe5f1ff, 0, 75, Math.PI / 3.0, 0.8, 1.0);
      spotlight.position.set(x, GROUND + 0.3, -2.1);
      
      const targetObj = new THREE.Object3D();
      // Tilt target slightly downwards towards the road so the light cone intersects the asphalt beautifully!
      targetObj.position.set(x, GROUND - 0.5, -28.0);
      this.playerCarMesh.add(targetObj);
      spotlight.target = targetObj;
      
      this.playerCarMesh.add(spotlight);

      if (idx === 0) {
        this.leftHeadlightSource = spotlight;
      } else {
        this.rightHeadlightSource = spotlight;
      }
    });

    // Red taillights with low-intensity point lights for high-quality ambient tail glows
    [-0.68, 0.68].forEach(x => {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.07), tailMat);
      t.position.set(x, GROUND + 0.35, 2.05);
      this.playerCarMesh.add(t);

      const redGlow = new THREE.PointLight(0xff0000, 0, 4, 2.0);
      redGlow.position.set(x, GROUND + 0.35, 2.1);
      this.playerCarMesh.add(redGlow);
    });

    // Dynamic Under-car Neon Underglow Point Light (updated in updateCarMaterial to match active colors)
    this.underglowSource = new THREE.PointLight(0x00f0ff, 0, 15, 1.25);
    this.underglowSource.position.set(0, 0.1, 0);
    this.playerCarMesh.add(this.underglowSource);

    // Wheels & rims (dynamic spinning)
    const tireGeo = new THREE.CylinderGeometry(GROUND, GROUND, 0.34, 14);
    const rimGeo = new THREE.CylinderGeometry(GROUND * 0.55, GROUND * 0.55, 0.36, 10);
    const wheelPositions = [
      [-0.98, GROUND, -1.32],
      [0.98, GROUND, -1.32],
      [-0.98, GROUND, 1.32],
      [0.98, GROUND, 1.32]
    ];

    this.wheelGroups = [];
    wheelPositions.forEach(p => {
      const wGroup = new THREE.Group();
      wGroup.position.set(p[0], p[1], p[2]);

      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.rotation.z = Math.PI / 2;
      wGroup.add(tire);

      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.rotation.z = Math.PI / 2;
      wGroup.add(rim);

      // Distinct visual Spokes so spin is obvious
      const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(GROUND * 1.05, 0.08, 0.38), trimMat);
      const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, GROUND * 1.05, 0.38), trimMat);
      wGroup.add(spoke1);
      wGroup.add(spoke2);

      this.playerCarMesh.add(wGroup);
      this.wheelGroups.push(wGroup);
    });

    // Rear High-performance Racing Spoiler Wing
    const spoilerStrutLeft = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.45, 0.15), trimMat);
    spoilerStrutLeft.position.set(-0.68, GROUND + 0.62 + 0.18, 1.7);
    this.playerCarMesh.add(spoilerStrutLeft);

    const spoilerStrutRight = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.45, 0.15), trimMat);
    spoilerStrutRight.position.set(0.68, GROUND + 0.62 + 0.18, 1.7);
    this.playerCarMesh.add(spoilerStrutRight);

    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.06, 0.48), this.carBodyMaterial);
    spoilerWing.position.set(0, GROUND + 0.62 + 0.42, 1.7);
    spoilerWing.rotation.x = -0.15; // aerodynamic pitch down
    this.playerCarMesh.add(spoilerWing);

    // Dual Chrome Exhaust Pipes
    const exhaustMat = new THREE.MeshStandardMaterial({ color: 0x444850, metalness: 0.9, roughness: 0.15 });
    const pipeLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 8), exhaustMat);
    pipeLeft.rotation.x = Math.PI / 2;
    pipeLeft.position.set(-0.45, GROUND + 0.17, 2.05);
    this.playerCarMesh.add(pipeLeft);

    const pipeRight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 8), exhaustMat);
    pipeRight.rotation.x = Math.PI / 2;
    pipeRight.position.set(0.45, GROUND + 0.17, 2.05);
    this.playerCarMesh.add(pipeRight);

    // Exhaust Boost Flame Cones
    this.exhaustFlames = [];
    const flameGeo = new THREE.ConeGeometry(0.06, 0.45, 8);
    flameGeo.translate(0, 0.225, 0); // translate pivot to base
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff4500,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    });

    [-0.45, 0.45].forEach(x => {
      const flame = new THREE.Mesh(flameGeo, flameMat.clone());
      flame.rotation.x = Math.PI / 2;
      flame.position.set(x, GROUND + 0.17, 2.2);
      this.playerCarMesh.add(flame);
      this.exhaustFlames.push(flame);
    });

    // Under-car ambient shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 20),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.015;
    this.playerCarMesh.add(shadow);

    this.scene.add(this.playerCarMesh);
  }

  private buildCarModel(colorHex: number): THREE.Group {
    const car = new THREE.Group();

    // Check if theme is a dark theme to enable vibrant cyber-glow headlights & taillights for other cars
    const isDarkTheme = ['night', 'forest', 'tunnel', 'storm', 'rain', 'sand', 'jungle', 'snow'].includes(this.currentThemeId);
    const headIntensity = isDarkTheme ? 3.5 : 0.55;
    const tailIntensity = isDarkTheme ? 2.5 : 0.55;

    const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.55, roughness: 0.35 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x14161b, metalness: 0.4, roughness: 0.55 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0e1620, metalness: 0.9, roughness: 0.12, transparent: true, opacity: 0.6 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.0, roughness: 0.9 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xc7ccd2, metalness: 1.0, roughness: 0.3 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xdceeff, emissiveIntensity: headIntensity, metalness: 0.2, roughness: 0.4 });
    const tailMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0xd21313, emissiveIntensity: tailIntensity, metalness: 0.2, roughness: 0.4 });

    const GROUND = 0.42;

    // Car Body Base
    const lower = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.62, 4.05), bodyMat);
    lower.position.set(0, GROUND + 0.31, 0);
    car.add(lower);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.16, 1.15), bodyMat);
    hood.position.set(0, GROUND + 0.62 + 0.08, -1.35);
    hood.rotation.x = 0.09;
    car.add(hood);

    const trunk = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.14, 0.85), bodyMat);
    trunk.position.set(0, GROUND + 0.62 + 0.07, 1.55);
    trunk.rotation.x = -0.06;
    car.add(trunk);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 2.0), glassMat);
    cabin.position.set(0, GROUND + 0.62 + 0.25, 0.05);
    car.add(cabin);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 1.55), bodyMat);
    roof.position.set(0, GROUND + 0.62 + 0.5 + 0.04, 0.0);
    car.add(roof);

    const wind = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.5, 0.08), glassMat);
    wind.position.set(0, GROUND + 0.62 + 0.21, -0.98);
    wind.rotation.x = 0.32;
    car.add(wind);

    const rearWind = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.46, 0.08), glassMat);
    rearWind.position.set(0, GROUND + 0.62 + 0.19, 1.05);
    rearWind.rotation.x = -0.30;
    car.add(rearWind);

    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.22), trimMat);
    frontBumper.position.set(0, GROUND + 0.17, -2.0);
    car.add(frontBumper);

    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.34, 0.22), trimMat);
    rearBumper.position.set(0, GROUND + 0.17, 2.0);
    car.add(rearBumper);

    // Side mirrors
    [-0.98, 0.98].forEach(x => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.28), bodyMat);
      m.position.set(x, GROUND + 0.62 + 0.18, -0.75);
      car.add(m);
    });

    // Headlights
    [-0.68, 0.68].forEach((x, idx) => {
      // 3D Realistic Headlight Assembly Group
      const hGroup = new THREE.Group();
      hGroup.position.set(x, GROUND + 0.3, -2.05);

      // 1. Dark Chrome Housing / Bezel backing
      const housingMat = new THREE.MeshStandardMaterial({ color: 0x111318, metalness: 0.95, roughness: 0.15 });
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.08), housingMat);
      hGroup.add(housing);

      // 2. High-intensity Dual-Projector LED bulbs inside
      [-0.08, 0.08].forEach(dx => {
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), headMat);
        bulb.position.set(dx, 0, -0.015);
        hGroup.add(bulb);
      });

      // 3. Clear Protective Glass Lens Cover
      const lensMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        roughness: 0.05,
        metalness: 0.9
      });
      const glassLens = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.17, 0.01), lensMat);
      glassLens.position.set(0, 0, -0.041);
      hGroup.add(glassLens);

      car.add(hGroup);
    });

    // Taillights
    [-0.68, 0.68].forEach(x => {
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.07), tailMat);
      t.position.set(x, GROUND + 0.35, 2.05);
      car.add(t);
    });

    // Wheels & rims
    const tireGeo = new THREE.CylinderGeometry(GROUND, GROUND, 0.34, 14);
    const rimGeo = new THREE.CylinderGeometry(GROUND * 0.55, GROUND * 0.55, 0.36, 10);
    const wheelPositions = [
      [-0.98, GROUND, -1.32],
      [0.98, GROUND, -1.32],
      [-0.98, GROUND, 1.32],
      [0.98, GROUND, 1.32]
    ];

    wheelPositions.forEach(p => {
      const wGroup = new THREE.Group();
      wGroup.position.set(p[0], p[1], p[2]);

      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.rotation.z = Math.PI / 2;
      wGroup.add(tire);

      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.rotation.z = Math.PI / 2;
      wGroup.add(rim);

      const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(GROUND * 1.05, 0.08, 0.38), trimMat);
      const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, GROUND * 1.05, 0.38), trimMat);
      wGroup.add(spoke1);
      wGroup.add(spoke2);

      car.add(wGroup);
    });

    // Rear High-performance Racing Spoiler Wing
    const spoilerStrutLeft = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.45, 0.15), trimMat);
    spoilerStrutLeft.position.set(-0.68, GROUND + 0.62 + 0.18, 1.7);
    car.add(spoilerStrutLeft);

    const spoilerStrutRight = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.45, 0.15), trimMat);
    spoilerStrutRight.position.set(0.68, GROUND + 0.62 + 0.18, 1.7);
    car.add(spoilerStrutRight);

    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.06, 0.48), bodyMat);
    spoilerWing.position.set(0, GROUND + 0.62 + 0.42, 1.7);
    spoilerWing.rotation.x = -0.15;
    car.add(spoilerWing);

    // Dual Exhaust Pipes
    const exhaustMat = new THREE.MeshStandardMaterial({ color: 0x444850, metalness: 0.9, roughness: 0.15 });
    const pipeLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 8), exhaustMat);
    pipeLeft.rotation.x = Math.PI / 2;
    pipeLeft.position.set(-0.45, GROUND + 0.17, 2.05);
    car.add(pipeLeft);

    const pipeRight = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 8), exhaustMat);
    pipeRight.rotation.x = Math.PI / 2;
    pipeRight.position.set(0.45, GROUND + 0.17, 2.05);
    car.add(pipeRight);

    return car;
  }

  private createSpeechBubbleTexture(text: string): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 512, 160);
      // Background bubble
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.strokeStyle = '#dc2626'; // Bold red outline
      ctx.lineWidth = 10;
      
      // Draw rounded rect
      ctx.beginPath();
      ctx.roundRect(12, 12, 488, 106, 22);
      ctx.fill();
      ctx.stroke();

      // Bubble pointer tail pointing down-left towards driver window
      ctx.beginPath();
      ctx.moveTo(120, 118);
      ctx.lineTo(80, 152);
      ctx.lineTo(160, 118);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fill();

      // Text styling
      ctx.fillStyle = '#1e1b4b'; // Deep navy text
      ctx.font = '900 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      ctx.fillText(text, 256, 65);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }

  private buildDriverAndBubble(): { driverGroup: THREE.Group; driverArm: THREE.Mesh; speechBubble: THREE.Mesh } {
    const driverGroup = new THREE.Group();
    driverGroup.name = "driverGroup";

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xebac8b, roughness: 0.6 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xd9381e, roughness: 0.5 });
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });

    // Torso leaning out window
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.45, 0.28), shirtMat);
    driverGroup.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), skinMat);
    head.position.set(0, 0.38, 0);
    driverGroup.add(head);

    // Cap
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.1, 0.28), capMat);
    cap.position.set(0, 0.52, -0.02);
    driverGroup.add(cap);

    // Angry eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const eye1 = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeMat);
    eye1.position.set(-0.07, 0.42, -0.18);
    const eye2 = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeMat);
    eye2.position.set(0.07, 0.42, -0.18);
    driverGroup.add(eye1);
    driverGroup.add(eye2);

    // Shouting open mouth
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0x7f1d1d });
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.02), mouthMat);
    mouth.position.set(0, 0.34, -0.19);
    driverGroup.add(mouth);

    // Waving Arm extended out of window
    const driverArm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), shirtMat);
    driverArm.position.set(-0.22, 0.1, -0.12);
    driverArm.rotation.z = Math.PI / 4;
    driverGroup.add(driverArm);

    // Position driver leaning out of driver-side window
    driverGroup.position.set(-0.85, 0.78, -0.2);
    driverGroup.rotation.y = -Math.PI / 2;
    driverGroup.visible = false;

    // Build 3D Speech Bubble Mesh
    const initialTexture = this.createSpeechBubbleTexture("DRIVE CAREFULLY!");
    const bubbleMat = new THREE.MeshBasicMaterial({
      map: initialTexture,
      transparent: true,
      side: THREE.DoubleSide
    });
    const speechBubble = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), bubbleMat);
    speechBubble.position.set(0, 2.5, 0);
    speechBubble.visible = false;

    return { driverGroup, driverArm, speechBubble };
  }

  private buildObstacles() {
    const colors = [0xff5a4d, 0xffd23f, 0x9a5bff, 0x35d488];
    let d = 60;
    while (d < TOTAL_TRACK_LEN - 40) {
      d += 70 + Math.random() * 90;
      const lane = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.65);
      
      const oColor = colors[Math.floor(Math.random() * colors.length)];
      const mesh = this.buildCarModel(oColor);

      // Attach driver group and speech bubble
      const { driverGroup, driverArm, speechBubble } = this.buildDriverAndBubble();
      mesh.add(driverGroup);
      mesh.add(speechBubble);

      this.scene.add(mesh);

      const obstacleDist = d % TOTAL_TRACK_LEN;
      const p = this.getPointOnTrack(obstacleDist);
      const obstacleOffset = lane * HALF_ROAD * 0.82;
      const baseX = p.x + p.rightX * obstacleOffset;
      const baseY = p.y + GROUND_CLEARANCE;
      const baseZ = p.z + p.rightZ * obstacleOffset;
      const yaw = p.yaw;

      mesh.position.set(baseX, baseY, baseZ);
      mesh.rotation.y = -yaw;

      const obstacleSpeed = 11.5 + Math.random() * 8.5; // Smooth forward movement speed between 11.5 and 20.0 m/s
      this.obstacles.push({
        dist: obstacleDist,
        initialDist: obstacleDist,
        lane,
        mesh,
        hit: false,
        baseX,
        baseY,
        baseZ,
        yaw,
        speed: obstacleSpeed,
        driverGroup,
        driverArm,
        speechBubble
      });
    }
  }

  private buildCoins() {
    // Clean up existing coins first if any
    this.coins.forEach(c => this.scene.remove(c.mesh));
    this.coins = [];

    if (!this.coinGeometry) {
      // Create a beautiful circular 3D shape (larger, beveled)
      const circleShape = new THREE.Shape();
      const radius = 0.52; // Circular coins and "little big"
      circleShape.absarc(0, 0, radius, 0, Math.PI * 2, false);

      // Extrude the shape with elegant beveling to give it real 3D volume
      const extrudeSettings = {
        depth: 0.11, // thicker, solid 3D coin appearance
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.03,
        bevelSegments: 4,
        curveSegments: 24
      };

      this.coinGeometry = new THREE.ExtrudeGeometry(circleShape, extrudeSettings);
      // Center the geometry so it rotates perfectly around its midpoint
      this.coinGeometry.center();
    }

    if (!this.coinMaterial) {
      this.coinMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd700, // Shiny gold
        metalness: 0.9,
        roughness: 0.15,
        emissive: 0xb58900,
        emissiveIntensity: 0.25
      });
    }

    const coinGeo = this.coinGeometry;
    const coinMat = this.coinMaterial;

    let d = 30;
    while (d < TOTAL_TRACK_LEN - 10) {
      // Choose a lane: left, center, right (-0.65, 0, 0.65)
      const laneVal = (Math.floor(Math.random() * 3) - 1) * 0.65;
      
      // Prevent overlapping too close to obstacles (within 15m)
      const isNearObstacle = this.obstacles.some(o => Math.abs(o.dist - d) < 15);
      if (isNearObstacle) {
        d += 15;
        continue;
      }

      // Spawn a group/chain of 3-4 consecutive coins spaced 4.5m apart
      const chainCount = 3 + Math.floor(Math.random() * 2);
      for (let i = 0; i < chainCount; i++) {
        const coinDist = d + i * 4.5;
        if (coinDist >= TOTAL_TRACK_LEN) break;

        const mesh = new THREE.Mesh(coinGeo, coinMat);
        this.scene.add(mesh);

        const p = this.getPointOnTrack(coinDist);
        const coinOffset = laneVal * HALF_ROAD * 0.82;
        const baseX = p.x + p.rightX * coinOffset;
        const baseY = p.y + 0.55; // baseline float height
        const baseZ = p.z + p.rightZ * coinOffset;
        const yaw = p.yaw;

        mesh.position.set(baseX, baseY, baseZ);
        mesh.rotation.set(0.2, -yaw, 0.1);

        this.coins.push({
          dist: coinDist,
          lane: laneVal,
          mesh,
          collected: false,
          baseX,
          baseY,
          baseZ,
          yaw
        });
      }
      // Spacing between coin groups
      d += 45 + Math.random() * 35;
    }
  }

  private buildBoosts() {
    // Clean up existing boosts first if any
    this.boosts.forEach(b => this.scene.remove(b.mesh));
    this.boosts = [];

    if (!this.boostGeometry) {
      // Create a beautiful lightning bolt shape matching the user's uploaded image, scaled larger (approx 1.45x)
      const lightningShape = new THREE.Shape();
      lightningShape.moveTo(0.51, 0.94);       // Top-right tip
      lightningShape.lineTo(-0.22, 0.17);      // Right inner angle
      lightningShape.lineTo(0.51, 0.17);       // Right wing tip
      lightningShape.lineTo(-0.51, -0.94);     // Bottom-left tip
      lightningShape.lineTo(0.17, -0.15);      // Left inner angle
      lightningShape.lineTo(-0.46, -0.15);     // Left wing tip
      lightningShape.closePath();

      const extrudeSettings = {
        depth: 0.18, // thicker 3D profile to support larger size
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.04,
        bevelSegments: 4,
        curveSegments: 16
      };

      this.boostGeometry = new THREE.ExtrudeGeometry(lightningShape, extrudeSettings);
      this.boostGeometry.center();
    }

    if (!this.boostMaterial) {
      this.boostMaterial = new THREE.MeshStandardMaterial({
        color: 0xa855f7, // Beautiful bright purple (purple-500)
        metalness: 0.8,
        roughness: 0.1,
        emissive: 0x6b21a8, // Deep purple emissive glow
        emissiveIntensity: 2.5
      });
    }

    // Reuse a beautiful torus geometry for the 3D circle around the boost symbol on the road
    const torusGeom = new THREE.TorusGeometry(1.65, 0.12, 10, 32);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0x7e22ce, // Rich dark purple
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x581c87, // glowing purple ring
      emissiveIntensity: 3.5
    });

    // Let's spawn about 12-15 boost pads along the entire track
    let d = 110; // Start a bit after the initial start line
    while (d < TOTAL_TRACK_LEN - 60) {
      // Pick a lane: -0.65 (left), 0 (center), or 0.65 (right)
      const laneVal = (Math.floor(Math.random() * 3) - 1) * 0.65;

      // Ensure it's not too close to an obstacle or a coin
      const isNearObstacle = this.obstacles.some(o => Math.abs(o.dist - d) < 15);
      if (isNearObstacle) {
        d += 25;
        continue;
      }

      const p = this.getPointOnTrack(d);
      const boostOffset = laneVal * HALF_ROAD * 0.82;
      const baseX = p.x + p.rightX * boostOffset;
      const baseY = p.y + 0.85; // stand standing upright & floating nicely above road
      const baseZ = p.z + p.rightZ * boostOffset;
      const yaw = p.yaw;

      // Create a group that holds the lightning bolt AND the 3D purple circle torus
      const group = new THREE.Group();

      // 1. Lightning bolt mesh
      const boltMesh = new THREE.Mesh(this.boostGeometry, this.boostMaterial);
      boltMesh.castShadow = true;
      group.add(boltMesh);

      // 2. Torus lying flat around it
      const torusMesh = new THREE.Mesh(torusGeom, torusMat);
      torusMesh.rotation.x = Math.PI / 2; // Lie flat
      torusMesh.position.y = -0.7; // just above road surface relative to group center
      torusMesh.castShadow = true;
      group.add(torusMesh);

      group.position.set(baseX, baseY, baseZ);
      group.rotation.set(0.1, -yaw, 0.05); // slightly tilted like coins to catch lighting beautifully

      this.scene.add(group);

      this.boosts.push({
        dist: d,
        lane: laneVal,
        mesh: group,
        cooldownTimer: 0,
        baseX,
        baseY,
        baseZ,
        yaw
      });

      // Advance by a nice gap (e.g. 280-400m)
      d += 280 + Math.random() * 120;
    }
  }

  private buildFuels() {
    // Clean up existing fuels first if any
    this.fuels.forEach(f => this.scene.remove(f.mesh));
    this.fuels = [];

    // Base geometries for 3D canister - scaled up 1.4x for high visibility
    const bodyGeom = new THREE.BoxGeometry(1.0, 1.25, 0.65);
    const bandGeom = new THREE.BoxGeometry(1.02, 0.22, 0.67);
    const capGeom = new THREE.CylinderGeometry(0.17, 0.17, 0.22, 10);

    // High-end realistic 3D materials: Metallic dark blue body and polished accents
    const blueMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a, // Deep royal dark blue
      metalness: 0.92,
      roughness: 0.12,
      emissive: 0x1e40af, // Sleek inner neon-blue glow
      emissiveIntensity: 1.5
    });

    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc, // High-gloss ice white for realistic contrast band
      metalness: 0.85,
      roughness: 0.15,
      emissive: 0x60a5fa, // cyan-blue emissive highlights
      emissiveIntensity: 1.2
    });

    const capMat = new THREE.MeshStandardMaterial({
      color: 0x111827, // Matte stealth black nozzle/cap
      metalness: 0.6,
      roughness: 0.4
    });

    // Let's spawn fuel canisters spaced out along the road (approx every 550 - 750 meters)
    let d = 160; // start after first booster
    while (d < TOTAL_TRACK_LEN - 30) {
      // Choose lane: left (-0.65), center (0), or right (0.65)
      const laneVal = (Math.floor(Math.random() * 3) - 1) * 0.65;

      // Ensure it is not too close to obstacles or boosts
      const isNearObstacle = this.obstacles.some(o => Math.abs(o.dist - d) < 15);
      const isNearBoost = this.boosts.some(b => Math.abs(b.dist - d) < 15);
      if (isNearObstacle || isNearBoost) {
        d += 20;
        continue;
      }

      const p = this.getPointOnTrack(d);
      const fuelOffset = laneVal * HALF_ROAD * 0.82;
      const baseX = p.x + p.rightX * fuelOffset;
      const baseY = p.y + 1.25; // Floating gracefully over the road
      const baseZ = p.z + p.rightZ * fuelOffset;
      const yaw = p.yaw;

      // Create a compound Group to represent the 3D canister
      const group = new THREE.Group();

      const bodyMesh = new THREE.Mesh(bodyGeom, blueMat);
      bodyMesh.castShadow = true;
      group.add(bodyMesh);

      const bandMesh = new THREE.Mesh(bandGeom, bandMat);
      bandMesh.position.y = -0.07; // middle band
      group.add(bandMesh);

      const capMesh = new THREE.Mesh(capGeom, capMat);
      capMesh.position.set(-0.21, 0.71, 0); // slightly offset cap for realistic nozzle style
      group.add(capMesh);

      const handleGeom = new THREE.BoxGeometry(0.42, 0.11, 0.14);
      const handleMesh = new THREE.Mesh(handleGeom, capMat);
      handleMesh.position.set(0.17, 0.68, 0);
      group.add(handleMesh);

      group.position.set(baseX, baseY, baseZ);
      group.rotation.set(0.1, -yaw, 0.05);

      this.scene.add(group);

      this.fuels.push({
        dist: d,
        lane: laneVal,
        mesh: group,
        collected: false,
        baseX,
        baseY,
        baseZ,
        yaw
      });

      // Spacing between fuel canisters (approx 550 - 750 meters)
      d += 550 + Math.random() * 200;
    }
  }

  private recenterRain() {
    if (!this.rainSegments || !this.rainPositions || !this.rainSpeeds) return;
    const positions = this.rainPositions;
    const camPos = this.camera ? this.camera.position : new THREE.Vector3(0, 5, 0);
    const rainCount = this.rainSpeeds.length;
    const isSand = this.currentThemeId === 'sand';

    for (let i = 0; i < rainCount; i++) {
      const idx = i * 6;
      const rx = camPos.x + (Math.random() - 0.5) * 75;
      const rz = camPos.z + (Math.random() - 0.5) * 75;
      const ry = camPos.y + Math.random() * 32 - 2;
      const len = 0.6 + Math.random() * 0.8;

      positions[idx] = rx;
      positions[idx + 1] = ry;
      positions[idx + 2] = rz;

      positions[idx + 3] = rx - (isSand ? 1.5 : 0);
      positions[idx + 4] = ry - (isSand ? 0.15 : len);
      positions[idx + 5] = rz;
    }
    const posAttr = this.rainSegments.geometry.getAttribute('position') as THREE.BufferAttribute;
    if (posAttr) posAttr.needsUpdate = true;
  }

  private buildRain() {
    const rainCount = this.isMobile ? 320 : 750;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(rainCount * 6);
    this.rainSpeeds = new Float32Array(rainCount);

    const camPos = this.camera ? this.camera.position : new THREE.Vector3(0, 5, 0);

    for (let i = 0; i < rainCount; i++) {
      const rx = camPos.x + (Math.random() - 0.5) * 75;
      const rz = camPos.z + (Math.random() - 0.5) * 75;
      const ry = camPos.y + Math.random() * 32 - 2;

      const len = 0.6 + Math.random() * 0.8;

      positions[i * 6] = rx;
      positions[i * 6 + 1] = ry;
      positions[i * 6 + 2] = rz;

      positions[i * 6 + 3] = rx;
      positions[i * 6 + 4] = ry - len;
      positions[i * 6 + 5] = rz;

      this.rainSpeeds[i] = 22 + Math.random() * 18;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainPositions = positions;

    const material = new THREE.LineBasicMaterial({
      color: 0x90c3d4,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });

    this.rainSegments = new THREE.LineSegments(geometry, material);
    this.rainSegments.visible = false;
    this.rainSegments.frustumCulled = false;
    this.scene.add(this.rainSegments);
  }

  public applyTheme(themeId: ThemeId, force = false) {
    if (this.currentThemeId === themeId && this.roadMesh && !force) {
      return;
    }

    const isFirstTime = !this.roadMesh;
    this.sourceThemeId = isFirstTime ? themeId : this.currentThemeId;
    this.targetThemeId = themeId;
    this.currentThemeId = themeId;

    if (!this.isGameActive) {
      this.initialSelectedThemeId = themeId;
    }
    SynthAudio.setAmbientTheme(themeId);

    const theme = THEMES[themeId];

    this.themeTransitionProgress = 1.0;
    this.cachedSkyColor.setHex(theme.skyColor);
    this.scene.background = this.cachedSkyColor;
    if (this.scene.fog) {
      (this.scene.fog as THREE.Fog).color.setHex(theme.skyColor);
    } else {
      this.scene.fog = new THREE.Fog(theme.skyColor, 85, 360);
    }

    this.hemiLight.color.setHex(0xffffff);
    this.hemiLight.groundColor.setHex(theme.groundColor);
    this.sunLight.color.setHex(theme.sunColor);
    this.sunLight.position.set(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]);

    // Dynamic visual celestial sun visibility and color adaptation
    if (this.sunVisualGroup) {
      const isSunVisible = ['day', 'sunset', 'sea', 'autumn', 'cherry', 'canyon', 'oasis'].includes(themeId);
      this.sunVisualGroup.visible = isSunVisible;
      
      if (isSunVisible) {
        this.sunVisualGroup.traverse((child: any) => {
          if (child instanceof THREE.Sprite) {
            const mat = child.material as THREE.SpriteMaterial;
            if (themeId === 'sunset') {
              // Neon Sunset: deep warm golden red colors
              mat.color.setHex(0xff5500);
              mat.opacity = child === this.sunRaysSprite ? 0.35 : 0.95;
            } else if (themeId === 'sea') {
              // Sea Coast: bright fresh morning gold colors
              mat.color.setHex(0xffaa44);
              mat.opacity = child === this.sunRaysSprite ? 0.55 : 1.0;
            } else if (themeId === 'cherry') {
              mat.color.setHex(0xffb7c5);
              mat.opacity = child === this.sunRaysSprite ? 0.6 : 0.9;
            } else if (themeId === 'autumn') {
              mat.color.setHex(0xffa500);
              mat.opacity = child === this.sunRaysSprite ? 0.7 : 0.95;
            } else {
              // Day (Shallow Bridge): realistic brilliant warm yellow sun in the sky!
              mat.color.setHex(0xffea33); // Beautiful vibrant warm yellow sun glow
              mat.opacity = child === this.sunRaysSprite ? 0.85 : 1.0;
            }
          }
        });
      }
    }

    // Dynamic visual celestial moon visibility and color adaptation
    if (this.moonVisualGroup) {
      const isMoonVisible = ['night', 'sunset', 'storm', 'rain', 'snow', 'tunnel', 'cyberpunk', 'aurora', 'volcano', 'twilight', 'sci_fi', 'glacier'].includes(themeId);
      this.moonVisualGroup.visible = isMoonVisible;

      if (isMoonVisible) {
        this.moonVisualGroup.traverse((child: any) => {
          if (child instanceof THREE.Sprite) {
            const mat = child.material as THREE.SpriteMaterial;
            if (themeId === 'sunset') {
              // Warm cyber pink-purple silver tone for Neon Sunset
              mat.color.setHex(0xffd5ff);
              mat.opacity = 0.85;
            } else if (themeId === 'night') {
              // Brilliant white-blue silver for Midnight Ride
              mat.color.setHex(0xe6f0ff);
              mat.opacity = 0.95;
            } else if (themeId === 'aurora') {
              mat.color.setHex(0x00ffcc);
              mat.opacity = 0.9;
            } else if (themeId === 'cyberpunk') {
              mat.color.setHex(0xff00ff);
              mat.opacity = 0.85;
            } else if (themeId === 'sci_fi') {
              mat.color.setHex(0x7000ff);
              mat.opacity = 0.9;
            } else if (['storm', 'rain', 'volcano'].includes(themeId)) {
              // Shrouded faint moon for storm/rain weather
              mat.color.setHex(0xa0b0cf);
              mat.opacity = 0.25;
            } else {
              // General night/snow weather
              mat.color.setHex(0xffffff);
              mat.opacity = 0.75;
            }
          }
        });
      }
    }

    // Dynamic player car headlights, taillights & underglow intensity based on active theme darkness
    const isDarkTheme = ['night', 'sunset', 'forest', 'tunnel', 'storm', 'rain', 'sand', 'jungle', 'snow', 'cyberpunk', 'aurora', 'volcano', 'twilight', 'sci_fi'].includes(themeId);
    if (isDarkTheme) {
      if (this.leftHeadlightSource) this.leftHeadlightSource.intensity = 45.0;
      if (this.rightHeadlightSource) this.rightHeadlightSource.intensity = 45.0;
      if (this.underglowSource) this.underglowSource.intensity = 5.5;
      if (this.headlightMaterial) this.headlightMaterial.emissiveIntensity = 3.5;
      if (this.taillightMaterial) this.taillightMaterial.emissiveIntensity = 2.5;
    } else {
      if (this.leftHeadlightSource) this.leftHeadlightSource.intensity = 0.0;
      if (this.rightHeadlightSource) this.rightHeadlightSource.intensity = 0.0;
      if (this.underglowSource) this.underglowSource.intensity = 0.0;
      if (this.headlightMaterial) this.headlightMaterial.emissiveIntensity = 0.55;
      if (this.taillightMaterial) this.taillightMaterial.emissiveIntensity = 0.55;
    }

    // Set player's volumetric headlight beam opacity dynamically
    if (this.playerHeadlightBeams) {
      this.playerHeadlightBeams.forEach(beam => {
        const mat = beam.material as THREE.MeshBasicMaterial;
        if (mat) {
          const maxOpacity = beam.userData && typeof beam.userData.maxOpacity === 'number' ? beam.userData.maxOpacity : 0.22;
          mat.opacity = isDarkTheme ? maxOpacity : 0.0;
        }
      });
    }

    if (this.groundMesh) {
      if (Array.isArray(this.groundMesh.material)) {
        this.groundMesh.material.forEach((m: any) => {
          if (m.color) m.color.setHex(theme.groundColor);
        });
      } else {
        const m = this.groundMesh.material as any;
        if (m && m.color) {
          m.color.setHex(theme.groundColor);
        }
      }
      this.groundMesh.visible = (themeId !== 'tunnel');
    }

    this.buildSea();

    // Rebuild/update track road mesh colors dynamically in-place & update scenery
    this.buildTrackRoad();
    this.buildScenery(); // Re-sculpt scenery items dynamically!

    // Update sea uniforms
    if (this.seaMaterial) {
      this.seaMaterial.uniforms.uDeep.value.setHex(theme.deepWaterColor);
      this.seaMaterial.uniforms.uShallow.value.setHex(theme.shallowWaterColor);
      this.seaMaterial.uniforms.uFogColor.value.setHex(theme.skyColor);
      this.seaMaterial.uniforms.uFogNear.value = 85.0;
      this.seaMaterial.uniforms.uFogFar.value = 360.0;
      
      const sunDir = new THREE.Vector3(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]).normalize();
      this.seaMaterial.uniforms.uSunDir.value.copy(sunDir);
    }

    // Show/hide rain segments depending on selected weather theme
    if (['rain', 'storm', 'snow', 'sand', 'volcano', 'cherry', 'aurora', 'glacier', 'sci_fi'].includes(themeId)) {
      if (!this.rainSegments) {
        this.buildRain();
      }
      if (this.rainSegments) {
        this.rainSegments.visible = true;
        const mat = this.rainSegments.material as THREE.LineBasicMaterial;
        if (themeId === 'snow') {
          mat.color.setHex(0xffffff);
          mat.opacity = 0.9;
        } else if (themeId === 'sand') {
          mat.color.setHex(0xd9ab73);
          mat.opacity = 0.7;
        } else if (themeId === 'storm') {
          mat.color.setHex(0x80b8d0);
          mat.opacity = 0.85;
        } else if (themeId === 'volcano') {
          mat.color.setHex(0xff4500); // Lava ember rain
          mat.opacity = 0.8;
        } else if (themeId === 'cherry') {
          mat.color.setHex(0xffb7c5); // Sakura blossom petals
          mat.opacity = 0.85;
        } else if (themeId === 'aurora') {
          mat.color.setHex(0x00ffcc); // Shimmering aurora particles
          mat.opacity = 0.75;
        } else if (themeId === 'glacier') {
          mat.color.setHex(0xa0e0ff); // Ice crystals
          mat.opacity = 0.85;
        } else if (themeId === 'sci_fi') {
          mat.color.setHex(0x00ffff); // Neon cosmic dust
          mat.opacity = 0.8;
        } else {
          // 'rain'
          mat.color.setHex(0x90c3d4);
          mat.opacity = 0.8;
        }
        mat.needsUpdate = true;
        this.recenterRain();
      }
    } else {
      if (this.rainSegments) {
        this.rainSegments.visible = false;
      }
    }
  }

  public applyCarColor(carColorId: CarColorId) {
    this.currentCarColorId = carColorId;
    this.updateCarMaterial();
  }

  public applyCarFinish(carFinishId: CarFinishId) {
    this.currentCarFinishId = carFinishId;
    this.updateCarMaterial();
  }

  private updateCarMaterial() {
    if (this.carBodyMaterial) {
      const colorHex = CAR_COLORS[this.currentCarColorId].hex;
      const finish = CAR_FINISHES[this.currentCarFinishId];

      this.carBodyMaterial.color.setHex(colorHex);
      this.carBodyMaterial.metalness = finish.metalness;
      this.carBodyMaterial.roughness = finish.roughness;

      if (this.currentCarFinishId === 'pearl') {
        this.carBodyMaterial.emissive.setHex(colorHex);
        this.carBodyMaterial.emissiveIntensity = 0.25;
      } else {
        this.carBodyMaterial.emissive.setHex(0x000000);
        this.carBodyMaterial.emissiveIntensity = 0;
      }
      this.carBodyMaterial.needsUpdate = true;

      if (this.underglowSource) {
        this.underglowSource.color.setHex(colorHex);
      }
    }
  }

  public start() {
    this.isGameActive = true;
    SynthAudio.startEngine();
    SynthAudio.startMusic();
    if (!this.isRunning) {
      this.isRunning = true;
      this.lastTime = performance.now();
      this.animate(this.lastTime);
    }
  }

  public stop() {
    this.isGameActive = false;
    SynthAudio.stopEngine();
    SynthAudio.stopMusic();
  }

  public reset() {
    this.distance = 0;
    this.trackDist = 0;
    this.speed = 12.0; // start with an initial forward momentum
    this.lane = 0;
    this.steerInput = 0;
    this.isCrashed = false;
    this.gasPressed = false;
    this.engineHealth = 100;
    this.invincibilityTimer = 0;
    this.startSafetyTimer = 1.8; // 1.8 seconds of startup safety window where crashes/gameover cannot be triggered
    this.obstacles.forEach(o => {
      o.hit = false;
      o.dist = o.initialDist;
      if (o.driverGroup) o.driverGroup.visible = false;
      if (o.speechBubble) o.speechBubble.visible = false;
      delete o.hitPosX;
      delete o.hitPosY;
      delete o.hitPosZ;
      delete o.velX;
      delete o.velY;
      delete o.velZ;
      delete o.rotX;
      delete o.rotY;
      delete o.rotZ;
      delete o.rotVelX;
      delete o.rotVelY;
      delete o.rotVelZ;
    });

    this.coinsCollected = 0;
    this.coins.forEach(c => {
      c.collected = false;
      c.mesh.visible = true;
    });
    if (this.onCoinCollected) {
      this.onCoinCollected(0);
    }

    this.boostTimer = 0;
    this.boosts.forEach(b => {
      b.cooldownTimer = 0;
      b.mesh.visible = true;
      b.mesh.scale.set(1, 1, 1);
    });

    // Reset fuel parameters
    this.fuel = 100.0;
    this.fuels.forEach(f => {
      f.collected = false;
      if (f.mesh) {
        f.mesh.visible = true;
        f.mesh.position.set(f.baseX, f.baseY, f.baseZ);
      }
    });

    this.cameraView = 'chase';
    this.currentCameraDistance = 11.5;

    // Dispose and clear dust particles
    if (this.dustGroup) {
      for (let i = this.dustGroup.children.length - 1; i >= 0; i--) {
        const child = this.dustGroup.children[i] as THREE.Mesh;
        this.dustGroup.remove(child);
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach(m => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }
    this.dustParticles = [];

    // Dispose and clear spark particles
    this.sparkParticles.forEach(p => {
      this.scene.remove(p.mesh);
      p.mesh.geometry.dispose();
      if (Array.isArray(p.mesh.material)) {
        p.mesh.material.forEach(m => m.dispose());
      } else {
        p.mesh.material.dispose();
      }
    });
    this.sparkParticles = [];

    // Reset falling/splash state variables
    this.isFallingIntoSea = false;
    this.hasSplashed = false;
    this.splashTimer = 0;
    this.playerCarMesh.scale.set(1, 1, 1);

    // Dispose and clear water splash/bubble particles
    if (this.waterSplashGroup) {
      for (let i = this.waterSplashGroup.children.length - 1; i >= 0; i--) {
        const child = this.waterSplashGroup.children[i] as THREE.Mesh;
        this.waterSplashGroup.remove(child);
        child.geometry.dispose();
        if (Array.isArray(child.material)) {
          child.material.forEach(m => m.dispose());
        } else {
          child.material.dispose();
        }
      }
    }
    this.waterSplashParticles = [];
    
    // Reset player car position
    const carPt = this.getPointOnTrack(0);
    this.playerCarMesh.position.set(carPt.x, carPt.y + GROUND_CLEARANCE, carPt.z);
    this.playerCarMesh.rotation.set(0, -carPt.yaw, 0);

    // Ensure weather particles are visible and recentered around start position
    if (['rain', 'storm', 'snow', 'sand'].includes(this.currentThemeId)) {
      if (!this.rainSegments) {
        this.buildRain();
      }
      if (this.rainSegments) {
        this.rainSegments.visible = true;
        this.recenterRain();
      }
    }

    this.start();
  }

  private animate = (now: number) => {
    if (!this.isRunning) return;
    this.animationId = requestAnimationFrame(this.animate);

    let dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    dt = Math.min(dt, 0.05);

    if (this.isPaused) {
      dt = 0;
    }

    // --- Weather / Theme Smooth Interpolation Transition ---
    if (this.themeTransitionProgress < 1.0) {
      this.themeTransitionProgress += dt / this.themeTransitionDuration;
      if (this.themeTransitionProgress > 1.0) {
        this.themeTransitionProgress = 1.0;
      }
      this.buildTrackRoad();
    }

    const tSec = now / 1000;

    // --- Update Realistic Celestial Sun Position & Shimmer ---
    if (this.sunVisualGroup && this.camera) {
      const theme = THEMES[this.currentThemeId];
      if (theme) {
        const sunDir = new THREE.Vector3(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]).normalize();
        // Position the sun visual group far in the sky, relative to the camera
        const distance = 350; // far away, before fog limits
        this.sunVisualGroup.position.copy(this.camera.position).addScaledVector(sunDir, distance);
        // Look back at the camera so flat sprites are billboarded
        this.sunVisualGroup.lookAt(this.camera.position);

        // Slow cinematic shimmering rotation for rays
        if (this.sunRaysSprite) {
          this.sunRaysSprite.rotation.z = tSec * 0.04;
        }
      }
    }

    // --- Update Realistic Celestial Moon Position ---
    if (this.moonVisualGroup && this.camera) {
      const theme = THEMES[this.currentThemeId];
      if (theme) {
        let moonDir: THREE.Vector3;
        if (this.currentThemeId === 'sunset') {
          // Opposite of sunset sun [-80, 50, -20] -> [80, 70, 20]
          moonDir = new THREE.Vector3(80, 70, 20).normalize();
        } else {
          // Where the main sky/moon light originates
          moonDir = new THREE.Vector3(theme.sunPos[0], theme.sunPos[1], theme.sunPos[2]).normalize();
        }
        const distance = 340; // slightly in front of the far sky backdrop
        this.moonVisualGroup.position.copy(this.camera.position).addScaledVector(moonDir, distance);
        this.moonVisualGroup.lookAt(this.camera.position);
      }
    }

    // --- Shader animation ---
    if (this.seaMaterial) {
      this.seaMaterial.uniforms.uTime.value = tSec;
    }

    // --- Rain, Snow and Sandstorm Particle Animation ---
    if (['rain', 'storm', 'snow', 'sand'].includes(this.currentThemeId)) {
      if (!this.rainSegments) {
        this.buildRain();
      }
      if (this.rainSegments) {
        this.rainSegments.visible = true;
      }
    }

    if (this.rainSegments && this.rainSegments.visible && this.rainPositions && this.rainSpeeds) {
      const posAttr = this.rainSegments.geometry.getAttribute('position') as THREE.BufferAttribute;
      const positions = this.rainPositions;
      const camPos = this.camera.position;
      const isSnow = this.currentThemeId === 'snow';
      const isSand = this.currentThemeId === 'sand';

      const rainCount = this.rainSpeeds.length;
      for (let i = 0; i < rainCount; i++) {
        const idx = i * 6;
        const speed = this.rainSpeeds[i];
        
        if (isSnow) {
          // Slow floating descent with horizontal floating drift
          const slowDescent = speed * 0.22;
          positions[idx + 1] -= slowDescent * dt;
          positions[idx + 4] -= slowDescent * dt;

          const drift = Math.sin(tSec + i * 0.1) * 1.8;
          positions[idx] += drift * dt;
          positions[idx + 3] += drift * dt;
        } else if (isSand) {
          // Intense lateral wind blowing sand particles sideways
          const windSpeedX = speed * 1.2;
          const windSpeedY = speed * 0.18;
          positions[idx] -= windSpeedX * dt;
          positions[idx + 3] -= windSpeedX * dt;

          positions[idx + 1] -= windSpeedY * dt;
          positions[idx + 4] -= windSpeedY * dt;
        } else {
          // Standard heavy vertical rain
          positions[idx + 1] -= speed * dt;
          positions[idx + 4] -= speed * dt;
        }

        const length = Math.max(0.6, positions[idx + 1] - positions[idx + 4]);
        const limitY = isSand ? (camPos.y - 6) : (camPos.y - 12);
        const dx = positions[idx] - camPos.x;
        const dz = positions[idx + 2] - camPos.z;
        const distSq = dx * dx + dz * dz;

        if (positions[idx + 4] < limitY || distSq > 40 * 40 || (isSand && positions[idx] < camPos.x - 35)) {
          const rx = camPos.x + (Math.random() - 0.5) * 60 + (isSand ? 20 : 0);
          const rz = camPos.z + (Math.random() - 0.5) * 60;
          const ry = camPos.y + 16 + Math.random() * 18;

          positions[idx] = rx;
          positions[idx + 1] = ry;
          positions[idx + 2] = rz;

          positions[idx + 3] = rx - (isSand ? 1.5 : 0);
          positions[idx + 4] = ry - (isSand ? 0.15 : length);
          positions[idx + 5] = rz;
        }
      }
      posAttr.needsUpdate = true;
    }

    // --- Lightning strike state update for Storm theme ---
    if (this.currentThemeId === 'storm') {
      if (tSec > this.nextLightningTime) {
        // Trigger lightning
        this.lightningIntensity = 0.8 + Math.random() * 0.4;
        this.nextLightningTime = tSec + 3.5 + Math.random() * 7.0;
        
        // Play thunder low rumble sound occasionally
        SynthAudio.playLightningCrash();
      }

      if (this.lightningIntensity > 0) {
        this.lightningIntensity -= dt * 4.5;
        if (this.lightningIntensity < 0) this.lightningIntensity = 0;
      }
    } else {
      this.lightningIntensity = 0;
    }

    // --- Apply lightning flashes & base lights with interpolated theme transition values ---
    const srcId = this.sourceThemeId || this.currentThemeId;
    const tgtId = this.targetThemeId || this.currentThemeId;

    const getThemeHemi = (id: ThemeId) => id === 'storm' ? 0.35 : (id === 'night' ? 0.4 : 1.1);
    const getThemeSun = (id: ThemeId) => id === 'storm' ? 0.15 : (id === 'night' ? 0.15 : (id === 'rain' ? 0.6 : 1.4));

    const srcHemi = getThemeHemi(srcId);
    const tgtHemi = getThemeHemi(tgtId);
    const baseHemi = THREE.MathUtils.lerp(srcHemi, tgtHemi, this.themeTransitionProgress);

    const srcSun = getThemeSun(srcId);
    const tgtSun = getThemeSun(tgtId);
    const baseSun = THREE.MathUtils.lerp(srcSun, tgtSun, this.themeTransitionProgress);

    if (this.currentThemeId === 'storm' && this.lightningIntensity > 0) {
      this.hemiLight.intensity = baseHemi + this.lightningIntensity * 2.8;
      this.sunLight.intensity = baseSun + this.lightningIntensity * 3.5;

      this.stormColor1.setHex(THEMES['storm'].skyColor);
      this.stormColor2.setHex(0xbadaff);
      this.cachedSkyColor.lerpColors(this.stormColor1, this.stormColor2, this.lightningIntensity);
    } else {
      this.hemiLight.intensity = baseHemi;
      this.sunLight.intensity = baseSun;

      const srcTheme = THEMES[srcId];
      const tgtTheme = THEMES[tgtId];
      const cSrcSky = new THREE.Color(srcTheme.skyColor);
      const cTgtSky = new THREE.Color(tgtTheme.skyColor);
      this.cachedSkyColor.lerpColors(cSrcSky, cTgtSky, this.themeTransitionProgress);
    }

    this.scene.background = this.cachedSkyColor;
    if (this.scene.fog) {
      (this.scene.fog as THREE.Fog).color.copy(this.cachedSkyColor);
    }
    if (this.seaMaterial) {
      this.seaMaterial.uniforms.uFogColor.value.copy(this.cachedSkyColor);

      const srcTheme = THEMES[srcId];
      const tgtTheme = THEMES[tgtId];

      const srcDeep = new THREE.Color(srcTheme.deepWaterColor);
      const tgtDeep = new THREE.Color(tgtTheme.deepWaterColor);
      this.seaMaterial.uniforms.uDeep.value.lerpColors(srcDeep, tgtDeep, this.themeTransitionProgress);

      const srcShallow = new THREE.Color(srcTheme.shallowWaterColor);
      const tgtShallow = new THREE.Color(tgtTheme.shallowWaterColor);
      this.seaMaterial.uniforms.uShallow.value.lerpColors(srcShallow, tgtShallow, this.themeTransitionProgress);

      const srcSunPos = new THREE.Vector3(srcTheme.sunPos[0], srcTheme.sunPos[1], srcTheme.sunPos[2]).normalize();
      const tgtSunPos = new THREE.Vector3(tgtTheme.sunPos[0], tgtTheme.sunPos[1], tgtTheme.sunPos[2]).normalize();
      this.seaMaterial.uniforms.uSunDir.value.copy(srcSunPos).lerp(tgtSunPos, this.themeTransitionProgress);
    }

    // Smoothly interpolate rain/snow/sand particles basic material color and opacity!
    if (this.rainSegments && this.rainSegments.visible) {
      const mat = this.rainSegments.material as THREE.LineBasicMaterial;
      if (mat) {
        const getRainHex = (id: ThemeId) => id === 'snow' ? 0xffffff : (id === 'sand' ? 0xd9ab73 : 0x90c3d4);
        const getRainOpacity = (id: ThemeId) => ['rain', 'storm', 'snow', 'sand'].includes(id) ? (id === 'snow' ? 0.9 : (id === 'sand' ? 0.6 : 0.55)) : 0.0;

        const srcColor = new THREE.Color(getRainHex(srcId));
        const tgtColor = new THREE.Color(getRainHex(tgtId));
        mat.color.lerpColors(srcColor, tgtColor, this.themeTransitionProgress);

        const srcOp = getRainOpacity(srcId);
        const tgtOp = getRainOpacity(tgtId);
        mat.opacity = THREE.MathUtils.lerp(srcOp, tgtOp, this.themeTransitionProgress);
        mat.needsUpdate = true;
      }
    }

    // --- Splash sprites scaling & fading ---
    this.splashSprites.forEach(s => {
      if (this.currentThemeId === 'sea') {
        s.sprite.visible = false;
        return;
      }
      const t = tSec * s.freq + s.phase;
      const waveValue = Math.max(0, Math.sin(t));
      const scaleMultiplier = 0.5 + waveValue * 0.9;
      s.sprite.scale.set(s.baseScale * scaleMultiplier, s.baseScale * 0.55 * scaleMultiplier, 1);
      (s.sprite.material as THREE.SpriteMaterial).opacity = waveValue * 0.9;
      s.sprite.visible = waveValue > 0.03;
    });

    if (this.isGameActive) {
      // --- Update Start Safety Timer ---
      if (this.startSafetyTimer > 0) {
        this.startSafetyTimer = Math.max(0, this.startSafetyTimer - dt);
      }

      // --- Update Boost Timer ---
      if (this.boostTimer > 0) {
        this.boostTimer = Math.max(0, this.boostTimer - dt);
      }

      // --- Update Invincibility Timer ---
      if (this.invincibilityTimer > 0) {
        this.invincibilityTimer = Math.max(0, this.invincibilityTimer - dt);
        // Flashing effect
        const flashFreq = 16;
        this.playerCarMesh.visible = Math.floor(tSec * flashFreq) % 2 === 0;
      } else {
        this.playerCarMesh.visible = true;
      }

      // --- Update Continuous Smoke & Sparks Damage Effects ---
      this.updateEngineDamageEffects(dt, tSec);

      // --- Steering & Lane Updates ---
      this.lane += this.steerInput * STEER_RATE * dt;

      // Constrain lane during start safety window to prevent off-road veering from early drag click-throughs
      if (this.startSafetyTimer > 0) {
        this.lane = Math.max(-0.95, Math.min(0.95, this.lane));
      }

      const offRoad = Math.abs(this.lane) > 1.0;
      const overCrash = Math.abs(this.lane) > CRASH_LIMIT;

      // --- Update Fuel reserve ---
      if (this.isGameActive && this.startSafetyTimer <= 0) {
        const fuelDrainRate = this.boostTimer > 0 ? 3.5 : 2.1; // consumes faster when boosting!
        this.fuel = Math.max(0, this.fuel - fuelDrainRate * dt);
      }

      // --- Engine Acceleration physics with Auto-cruise ---
      const minCruiseSpeed = 22.0; // Nice comfortable automatic moving speed
      if (this.fuel <= 0) {
        // Out of fuel! Rapidly decelerate to a complete stop in the middle of the road
        this.speed -= 28.0 * dt;
        this.speed = Math.max(0, this.speed);
        
        // Stop sound of accelerating engine
        SynthAudio.setEngineSpeed(0, false, 0);
        
        // Check if completely stopped
        if (this.speed <= 0.05 && this.isGameActive) {
          this.speed = 0;
          this.isGameActive = false;
          SynthAudio.stopEngine();
          if (this.onOutOfFuel) {
            this.onOutOfFuel();
          }
        }
      } else {
        if (this.boostTimer > 0) {
          this.speed += 48 * dt; // huge speed boost injection!
        } else if (this.gasPressed) {
          this.speed += BASE_ACCEL * dt;
        } else {
          if (this.speed < minCruiseSpeed) {
            this.speed += BASE_ACCEL * 1.5 * dt; // Automatically accelerate to cruising speed
          } else {
            this.speed -= COAST_DECEL * dt; // Gradually decay back to cruising speed if over it
            this.speed = Math.max(minCruiseSpeed, this.speed);
          }
        }
      }

      if (offRoad) {
        // Offroad still slows you down but maintains a tiny speed so you aren't completely stuck
        this.speed -= OFFROAD_DECEL * dt;

        // --- ROADBARRIER/GUARDRAIL SIDE SCRAPE EFFECT ---
        // Creates a continuous trail of blazing sparks when sliding against the safety walls/barriers
        if (Math.abs(this.lane) >= 1.22 && !overCrash && this.speed > 5.0 && !this.isCrashed) {
          const sideSign = Math.sign(this.lane);
          const carPt = this.getPointOnTrack(this.trackDist);
          
          // Outer guardrail boundary position
          const barrierOffset = sideSign * HALF_ROAD * 0.94;
          const scrapeX = carPt.x + carPt.rightX * barrierOffset;
          const scrapeY = carPt.y + GROUND_CLEARANCE + 0.12;
          const scrapeZ = carPt.z + carPt.rightZ * barrierOffset;

          // Generate spark particles dynamically at friction point
          this.spawnSparks(scrapeX, scrapeY, scrapeZ, Math.floor(Math.random() * 3) + 2);

          // Play high-fidelity metallic grinding scraping audio
          if (Math.random() < 0.15) {
            SynthAudio.playScrape();
          }

          // Scraping guardrail drains health very slightly (0.08% per frame) if not invincible
          if (this.invincibilityTimer <= 0) {
            this.engineHealth = Math.max(0, this.engineHealth - 0.08);
            if (this.engineHealth <= 0) {
              this.triggerCrash();
            }
          }
        }
      }

      if (this.fuel > 0) {
        const activeMaxSpeed = this.boostTimer > 0 ? MAX_SPEED * 1.45 : MAX_SPEED;
        this.speed = Math.max(4.0, Math.min(this.speed, activeMaxSpeed));
      }

      // Update real-time procedural synthesizer engine sound pitch with dynamic gas pedal and steering feedback
      SynthAudio.setEngineSpeed(this.speed / MAX_SPEED, this.gasPressed, this.steerInput);

      // --- Check Fatal Off-road Cliffs ---
      if (overCrash && this.speed > 3.0 && this.startSafetyTimer <= 0) {
        this.triggerCrash();
        return;
      }

      if (this.startSafetyTimer > 0) {
        this.lane = Math.max(-0.95, Math.min(0.95, this.lane));
      } else {
        this.lane = Math.max(-1.6, Math.min(1.6, this.lane));
      }

      // --- Travel Track Progress ---
      const deltaDistance = this.speed * dt;
      this.distance += deltaDistance;
      this.trackDist += deltaDistance;

      // Dynamic Weather/Theme Cycle removed to fix the chosen weather for the single selected game.

      // Update sliding window scenery dynamically
      this.updateScenerySlidingWindow();

      // Realistic flashing aviation beacons on Golden Gate Bridge towers
      if (this.beaconElements.length > 0) {
        const flashOn = (Math.floor(Date.now() / 600) % 2) === 0;
        for (let i = 0; i < this.beaconElements.length; i++) {
          const b = this.beaconElements[i];
          if (b.light) b.light.intensity = flashOn ? 6.0 : 0.0;
          if (b.mesh && b.mesh.material) {
            ((b.mesh.material as any).color as THREE.Color).setHex(flashOn ? 0xff3333 : 0x550000);
          }
        }
      }

      // --- Move Traffic/Obstacle Cars Forward ---
      this.obstacles.forEach(o => {
        o.dist = o.dist + o.speed * dt;
      });

      // --- Check obstacle/traffic collisions and side brushing ---
      this.obstacles.forEach(o => {
        if (o.hit) return;
        const diffDist = this.trackDist - o.dist;

        // Check fatal collision box range (head-on / high-velocity crash)
        // Restricted to genuine lateral overlap (< 0.31) and when the obstacle is in front of us (diffDist between -2.6 and 0.5)
        if (diffDist >= -2.6 && diffDist < 0.5 && Math.abs(this.lane - o.lane) < 0.31 && this.startSafetyTimer <= 0) {
          o.hit = true;

          // Capture current 3D position of the hit obstacle car
          const p = this.getPointOnTrack(o.dist);
          const obstacleOffset = o.lane * HALF_ROAD * 0.82;
          o.hitPosX = p.x + p.rightX * obstacleOffset;
          o.hitPosY = p.y + GROUND_CLEARANCE; // ALWAYS FIRMLY ON ROAD!
          o.hitPosZ = p.z + p.rightZ * obstacleOffset;

          // Push the hit obstacle car forward and sideways on the asphalt surface (STAY ON ROAD)
          const fwdX_o = Math.sin(-p.yaw);
          const fwdZ_o = -Math.cos(-p.yaw);
          const oSpeed = Math.max(this.speed * 0.8, 22.0);
          o.velX = fwdX_o * oSpeed + p.rightX * (Math.random() - 0.5) * 8.0;
          o.velY = 0.0; // ZERO vertical velocity - WILL NOT GO IN AIR!
          o.velZ = fwdZ_o * oSpeed + p.rightZ * (Math.random() - 0.5) * 8.0;

          // Ground horizontal spin only (no airborne flip)
          o.rotX = 0;
          o.rotY = -p.yaw;
          o.rotZ = 0;
          o.rotVelX = 0;
          o.rotVelY = (Math.random() > 0.5 ? 1.0 : -1.0) * (6.0 + Math.random() * 4.0);
          o.rotVelZ = 0;

          // Random angry driver shout phrases requested by user:
          const shoutPhrases = [
            "Drive carefully!",
            "Why are you hitting my car?!",
            "Are you drunk?!"
          ];
          const chosenPhrase = shoutPhrases[Math.floor(Math.random() * shoutPhrases.length)];
          o.shoutText = chosenPhrase;

          // Reveal driver leaning out window and show speech bubble overhead
          if (o.speechBubble) {
            const newTex = this.createSpeechBubbleTexture(chosenPhrase.toUpperCase());
            o.speechBubble.material.map = newTex;
            o.speechBubble.material.needsUpdate = true;
            o.speechBubble.visible = true;
          }
          if (o.driverGroup) {
            o.driverGroup.visible = true;
          }

          // Trigger speech synthesis voice audio & angry honk
          SynthAudio.playAngryShout(chosenPhrase);
          if (this.onDriverShout) {
            this.onDriverShout(chosenPhrase);
          }

          if (this.invincibilityTimer <= 0) {
            this.engineHealth = Math.max(0, this.engineHealth - 35); // Takes 3 head-on hits
            if (this.engineHealth <= 0) {
              this.triggerCrash(o);
            } else {
              this.invincibilityTimer = 2.0; // 2 seconds of safety invincibility
              this.speed = Math.max(12.0, this.speed * 0.3); // lose speed dramatically to reflect impact force
              this.onObstacleHit(); // Trigger red HUD alert flash & shake
              
              // Extra heavy spark explosion at impact point
              this.spawnSparks(o.hitPosX, o.hitPosY, o.hitPosZ, 30);
            }
          }
        } else if (Math.abs(diffDist) < 3.2 && Math.abs(this.lane - o.lane) >= 0.31 && Math.abs(this.lane - o.lane) < 0.55 && this.speed > 5.0 && !this.isCrashed) {
          // --- REAL-TIME SIDE BRUSH / GRIND AGAINST TRAFFIC VEHICLES ---
          // Spawns beautiful hot sparks at the precise, dynamic 3D contact boundary!
          const contactLane = (this.lane + o.lane) / 2;
          const p = this.getPointOnTrack((this.trackDist + o.dist) / 2);
          const contactOffset = contactLane * HALF_ROAD * 0.82;

          const contactX = p.x + p.rightX * contactOffset;
          const contactY = p.y + GROUND_CLEARANCE + 0.15;
          const contactZ = p.z + p.rightZ * contactOffset;

          // Spawn high-fidelity sparks (1 to 3 particles per frame)
          this.spawnSparks(contactX, contactY, contactZ, Math.floor(Math.random() * 3) + 1);

          // Audio scrape feedback
          if (Math.random() < 0.15) {
            SynthAudio.playScrape();
          }

          // Brushing against other cars also drains health slightly (0.12% per frame) if not invincible
          if (this.invincibilityTimer <= 0) {
            this.engineHealth = Math.max(0, this.engineHealth - 0.12);
            if (this.engineHealth <= 0) {
              this.triggerCrash(o);
            }
          }
        }
      });

      // --- Check coin collections ---
      this.coins.forEach(c => {
        if (c.collected) return;
        const diffDist = this.trackDist - c.dist;

        // Collect if within range (using generous hitbox for fun, responsive collection feel)
        if (Math.abs(diffDist) < 2.2 && Math.abs(this.lane - c.lane) < 0.38) {
          c.collected = true;
          c.mesh.visible = false;
          this.coinsCollected++;
          SynthAudio.playCoinCollect();
          if (this.onCoinCollected) {
            this.onCoinCollected(this.coinsCollected);
          }
        }
      });

      // --- Check boost pad collections ---
      this.boosts.forEach(b => {
        if (b.cooldownTimer > 0) return;
        const diffDist = this.trackDist - b.dist;

        if (Math.abs(diffDist) < 2.5 && Math.abs(this.lane - b.lane) < 0.45) {
          b.cooldownTimer = 5.0; // 5 seconds recharge cooldown
          this.boostTimer = 3.0; // 3 seconds speed boost duration
          SynthAudio.playBoost();
          b.mesh.visible = false;
        }
      });

      // --- Check fuel canister collections ---
      this.fuels.forEach(f => {
        if (f.collected) return;
        const diffDist = this.trackDist - f.dist;

        if (Math.abs(diffDist) < 2.5 && Math.abs(this.lane - f.lane) < 0.45) {
          f.collected = true;
          f.mesh.visible = false;
          // Restore 45% fuel capacity up to 100% max!
          this.fuel = Math.min(100.0, this.fuel + 45.0);
          SynthAudio.playBoost();
        }
      });

      // --- Rotate wheels (proportional to speed) ---
      const GROUND = 0.42;
      const wheelRotSpeed = (this.speed * dt) / GROUND;
      this.wheelGroups.forEach(wg => {
        wg.rotation.x += wheelRotSpeed;
      });

      // --- Animate exhaust flames based on gas/acceleration state ---
      this.exhaustFlames.forEach(flame => {
        if (this.speed > 0.1) {
          flame.visible = true;
          const isBoosting = this.boostTimer > 0;
          const baseScaleZ = isBoosting ? 4.5 : (this.gasPressed ? 2.0 : 0.6);
          const flicker = 0.82 + Math.sin(tSec * 45) * 0.22;
          flame.scale.set(flicker, flicker, baseScaleZ * flicker);
          if (isBoosting) {
            (flame.material as THREE.MeshBasicMaterial).color.setHex(0xff00ff); // Purple/magenta when super-boosting!
          } else {
            (flame.material as THREE.MeshBasicMaterial).color.setHex(this.gasPressed ? 0x00f0ff : 0xff4500); // cyan when normal accelerating, orange when cruising
          }
        } else {
          flame.visible = false;
        }
      });

      // --- Spawn & Update tire trailing dust particles ---
      this.updateDustParticles(dt);
    } else {
      this.exhaustFlames.forEach(flame => {
        flame.visible = false;
      });
    }

    const lateralOffset = this.lane * HALF_ROAD * 0.82;

    if (this.isFallingIntoSea) {
      // --- Update Falling/Skidding physics state ---
      const refPt = this.getPointOnTrack(this.trackDist);
      const isTunnel = (this.currentThemeId === 'tunnel');

      // Calculate distance from road center
      const relX = this.fallPosX - refPt.x;
      const relZ = this.fallPosZ - refPt.z;
      // Project onto road right-vector to check if we are physically on the road surface
      const lateralDist = Math.abs(relX * refPt.rightX + relZ * refPt.rightZ);
      const onRoad = lateralDist < HALF_ROAD;

      if (onRoad && this.fallPosY >= refPt.y - 0.15 && !isTunnel) {
        // --- SKIDDING ON ASPHALT SURFACE ---
        this.fallPosY = refPt.y + GROUND_CLEARANCE;
        this.fallVelY = 0;

        // Apply heavy skidding tire friction
        const skidDrag = 3.8;
        this.fallVelX -= this.fallVelX * skidDrag * dt;
        this.fallVelZ -= this.fallVelZ * skidDrag * dt;

        // Smoothly reduce tumbling to a skidding slide
        this.fallRotVelPitch *= 0.82;
        this.fallRotVelRoll *= 0.82;

        this.fallRotPitch += (0 - this.fallRotPitch) * 0.16;
        this.fallRotRoll += (0 - this.fallRotRoll) * 0.16;
        this.fallRotYaw += this.fallRotVelYaw * dt;

        // Move vehicle
        this.fallPosX += this.fallVelX * dt;
        this.fallPosZ += this.fallVelZ * dt;

        // Spawn sparks and smoke while grinding/skidding on pavement!
        const skidSpeed = Math.sqrt(this.fallVelX * this.fallVelX + this.fallVelZ * this.fallVelZ);
        if (skidSpeed > 3.0 && Math.random() < 0.35) {
          this.spawnSparks(this.fallPosX, this.fallPosY, this.fallPosZ, 3);
        }

        this.playerCarMesh.position.set(this.fallPosX, this.fallPosY, this.fallPosZ);
        this.playerCarMesh.rotation.set(this.fallRotPitch, this.fallRotYaw, this.fallRotRoll);

        // Skidded to a complete halt on the road pavement
        const speedSq = this.fallVelX * this.fallVelX + this.fallVelZ * this.fallVelZ;
        if (speedSq < 0.1) {
          this.isFallingIntoSea = false;
          this.stop();
          this.onCrash();
        }
      } else {
        // --- AIRBORNE FLYING OR PLUNGED IN SEA ---
        const gravity = 22.0; // slightly heavy gravity for dramatic plunging arcs
        const drag = this.hasSplashed ? 4.8 : 0.08;
        const vertDrag = this.hasSplashed ? 6.5 : 0.02;

        this.fallVelX -= this.fallVelX * drag * dt;
        this.fallVelY -= (gravity + this.fallVelY * vertDrag) * dt;
        this.fallVelZ -= this.fallVelZ * drag * dt;

        this.fallPosX += this.fallVelX * dt;
        this.fallPosY += this.fallVelY * dt;
        this.fallPosZ += this.fallVelZ * dt;

        // Rotational inertia decay
        const rDrag = this.hasSplashed ? 5.5 : 0.15;
        this.fallRotVelPitch -= this.fallRotVelPitch * rDrag * dt;
        this.fallRotVelRoll -= this.fallRotVelRoll * rDrag * dt;
        this.fallRotVelYaw -= this.fallRotVelYaw * rDrag * dt;

        this.fallRotPitch += this.fallRotVelPitch * dt;
        this.fallRotRoll += this.fallRotVelRoll * dt;
        this.fallRotYaw += this.fallRotVelYaw * dt;

        this.playerCarMesh.position.set(this.fallPosX, this.fallPosY, this.fallPosZ);
        this.playerCarMesh.rotation.set(this.fallRotPitch, this.fallRotYaw, this.fallRotRoll);

        // Check water surface collision (road center Y minus SEA_DROP offset)
        const waterSurfaceY = refPt.y - SEA_DROP;
        if (this.fallPosY <= waterSurfaceY && !this.hasSplashed) {
          this.hasSplashed = true;
          this.splashTimer = 0;

          if (isTunnel) {
            // No sea in tunnel: halt instantly against concrete floor
            this.fallVelX *= 0.05;
            this.fallVelY = 0;
            this.fallVelZ *= 0.05;
            this.fallRotVelPitch = 0;
            this.fallRotVelRoll = 0;
            this.fallRotVelYaw = 0;
          } else {
            // Trigger spectacular water splash plunge sound & particle fountain
            SynthAudio.playSplash();
            const impactSpeed = Math.sqrt(this.fallVelX * this.fallVelX + this.fallVelY * this.fallVelY + this.fallVelZ * this.fallVelZ);
            this.spawnWaterSplash(this.fallPosX, waterSurfaceY, this.fallPosZ, impactSpeed);

            // Water viscosity dampening velocities instantly
            this.fallVelX *= 0.12;
            this.fallVelY = -1.2; // slow sinking rate
            this.fallVelZ *= 0.12;

            this.fallRotVelPitch *= 0.08;
            this.fallRotVelRoll *= 0.08;
            this.fallRotVelYaw *= 0.08;
          }
        }

        if (this.hasSplashed) {
          this.splashTimer += dt;

          if (!isTunnel) {
            // Shrink/dissolve visual scale under water
            this.playerCarMesh.scale.multiplyScalar(Math.max(0.93, 1.0 - dt * 0.78));

            // Continuously emit rising gurgling air bubbles
            if (Math.random() < 0.45 && this.splashTimer < 1.1) {
              this.spawnBubbles(this.fallPosX, this.fallPosY + 0.3, this.fallPosZ);
            }
          }

          // Delay actual game over state transitions to allow sink sequence to play out
          if (this.splashTimer >= 1.9) {
            this.isFallingIntoSea = false;
            this.stop();
            this.onCrash();
          }
        }
      }
    } else {
      // --- Reposition player car & animate body roll ---
      const carPt = this.getPointOnTrack(this.trackDist);
      const carX = carPt.x + carPt.rightX * lateralOffset;
      const carZ = carPt.z + carPt.rightZ * lateralOffset;
      const carY = carPt.y + GROUND_CLEARANCE;

      this.playerCarMesh.position.set(carX, carY, carZ);
      // Yaw follows highway curves, Roll shifts on steer inertia
      this.playerCarMesh.rotation.set(0, -carPt.yaw, this.steerInput * -0.1);
    }

    // --- Camera Positioning based on CameraView ---
    if (!this.isGameActive) {
      // Elegant Orbiting Showcase Camera in the Main Menu to preview customizations
      const carPt = this.getPointOnTrack(this.trackDist);
      const carX = carPt.x + carPt.rightX * lateralOffset;
      const carZ = carPt.z + carPt.rightZ * lateralOffset;
      const carY = carPt.y + GROUND_CLEARANCE;

      const orbitSpeed = 0.52; // slow elegant rotation speed
      const radius = 6.2; // optimal distance to view customization details
      const angle = tSec * orbitSpeed;

      const camX = carX + Math.sin(angle) * radius;
      const camY = carY + 1.8 + Math.sin(tSec * 0.4) * 0.35; // smooth wave elevator motion
      const camZ = carZ + Math.cos(angle) * radius;

      this.camera.position.set(camX, camY, camZ);
      this.camera.lookAt(carX, carY + 0.35, carZ);
    } else if (this.cameraView === 'front') {
      if (this.isFallingIntoSea) {
        // IMMERSIVE 1ST-PERSON TUMBLE AND DROWN COCKPIT VIEW!
        this.camera.position.set(
          this.playerCarMesh.position.x,
          this.playerCarMesh.position.y + 1.15,
          this.playerCarMesh.position.z
        );
        this.camera.rotation.copy(this.playerCarMesh.rotation);
      } else {
        // FRONT ROAD VIEW: First-person camera mounted on the front/hood of the car looking forward at the track ahead
        const targetDistance = 0.5; // Mounted right on the front hood
        this.currentCameraDistance += (targetDistance - this.currentCameraDistance) * 0.15; // high response for first-person

        const cameraPt = this.getPointOnTrack(this.trackDist + this.currentCameraDistance);
        const cameraX = cameraPt.x + cameraPt.rightX * lateralOffset;
        const cameraZ = cameraPt.z + cameraPt.rightZ * lateralOffset;

        // Immersive lower elevation for speed sensation
        this.camera.position.set(cameraX, cameraPt.y + 1.85, cameraZ);

        // Add high-speed vibration shake
        let shakeIntensity = (this.speed / MAX_SPEED) * 0.04;
        if (this.currentThemeId === 'storm' && this.lightningIntensity > 0.8) {
          shakeIntensity += 0.08;
        }
        if (shakeIntensity > 0.005) {
          this.camera.position.x += (Math.random() - 0.5) * shakeIntensity;
          this.camera.position.y += (Math.random() - 0.5) * shakeIntensity;
          this.camera.position.z += (Math.random() - 0.5) * shakeIntensity;
        }

        // Look ahead along the highway/road
        const cameraLookAhead = 18.0;
        const lookPt = this.getPointOnTrack(this.trackDist + cameraLookAhead);
        this.camera.lookAt(lookPt.x, lookPt.y + 1.4, lookPt.z);
      }
    } else {
      // CHASE VIEW: Classic arcade third-person behind-car follow
      if (this.isFallingIntoSea) {
        // CINEMATIC SPECTATOR CAMERA AT THE EDGE OF THE ROAD LOOKING DOWN!
        // Stay stationary near the edge where they crashed to capture the spectacular plunge
        const cameraPt = this.getPointOnTrack(this.trackDist - 11.5);
        this.camera.position.set(cameraPt.x, cameraPt.y + 4.8, cameraPt.z);
        
        // Aim camera perfectly at the center of the sinking/falling car
        this.camera.lookAt(
          this.playerCarMesh.position.x,
          this.playerCarMesh.position.y + 0.4,
          this.playerCarMesh.position.z
        );
      } else {
        const targetDistance = 11.5 + (this.speed / MAX_SPEED) * 2.5 + (this.gasPressed ? 0.85 : 0);
        this.currentCameraDistance += (targetDistance - this.currentCameraDistance) * 0.08; // smooth easing

        const cameraPt = this.getPointOnTrack(this.trackDist - this.currentCameraDistance);
        const cameraX = cameraPt.x + cameraPt.rightX * lateralOffset * 0.55;
        const cameraZ = cameraPt.z + cameraPt.rightZ * lateralOffset * 0.55;
        
        // Place camera elevated behind the vehicle
        this.camera.position.set(cameraX, cameraPt.y + 5.2, cameraZ);

        // Add high-speed road & wind vibration shake
        let shakeIntensity = (this.speed / MAX_SPEED) * 0.035;
        if (this.currentThemeId === 'storm' && this.lightningIntensity > 0.8) {
          shakeIntensity += 0.08;
        }
        if (shakeIntensity > 0.005) {
          this.camera.position.x += (Math.random() - 0.5) * shakeIntensity;
          this.camera.position.y += (Math.random() - 0.5) * shakeIntensity;
          this.camera.position.z += (Math.random() - 0.5) * shakeIntensity;
        }

        // Aim ahead of vehicle location
        const cameraLookAhead = 14.0;
        const lookPt = this.getPointOnTrack(this.trackDist + cameraLookAhead);
        this.camera.lookAt(lookPt.x, lookPt.y + 2.0, lookPt.z);
      }
    }

    // --- Reposition obstacle cars dynamically as they move forward ---
    this.obstacles.forEach(o => {
      const distToPlayer = Math.abs(o.dist - this.trackDist);
      const wrappedDist = distToPlayer;

      if (o.hit && o.hitPosX !== undefined) {
        // Run physics for hit obstacle car - STAYING ON ROAD
        const drag = 1.8;
        o.velX = (o.velX ?? 0) - (o.velX ?? 0) * drag * dt;
        o.velY = 0.0; // Stay firmly on road
        o.velZ = (o.velZ ?? 0) - (o.velZ ?? 0) * drag * dt;

        o.hitPosX += o.velX * dt;
        const curRoadPt = this.getPointOnTrack(o.dist);
        o.hitPosY = curRoadPt.y + GROUND_CLEARANCE; // ALWAYS GROUNDED ON ROAD
        o.hitPosZ += o.velZ * dt;

        o.rotX = 0;
        o.rotY = (o.rotY ?? 0) + (o.rotVelY ?? 0) * dt;
        o.rotZ = 0;

        o.rotVelY = (o.rotVelY ?? 0) - (o.rotVelY ?? 0) * 2.2 * dt;

        o.mesh.visible = true;
        o.mesh.position.set(o.hitPosX, o.hitPosY, o.hitPosZ);
        o.mesh.rotation.set(0, o.rotY, 0);

        // Animate driver waving arm furiously while shouting
        if (o.driverGroup && o.driverGroup.visible) {
          if (o.driverArm) {
            o.driverArm.rotation.z = Math.sin(Date.now() * 0.018) * 0.5 + 0.3;
          }
        }
        // Keep 3D speech bubble facing camera
        if (o.speechBubble && o.speechBubble.visible) {
          o.speechBubble.quaternion.copy(this.camera.quaternion);
        }
      } else {
        const maxObstacleDist = this.isMobile ? 260 : 420;
        if (wrappedDist < maxObstacleDist) {
          o.mesh.visible = true;
          const p = this.getPointOnTrack(o.dist);
          const obstacleOffset = o.lane * HALF_ROAD * 0.82;
          o.mesh.position.set(
            p.x + p.rightX * obstacleOffset,
            p.y + GROUND_CLEARANCE,
            p.z + p.rightZ * obstacleOffset
          );
          o.mesh.rotation.set(0, -p.yaw, 0);
        } else {
          o.mesh.visible = false;
        }
      }
    });

    // --- Float & Spin coins dynamically using precalculated base coordinates ---
    const maxItemDist = this.isMobile ? 220 : 350;
    this.coins.forEach(c => {
      if (c.collected) {
        c.mesh.visible = false;
        return;
      }
      const distToPlayer = Math.abs(c.dist - this.trackDist);
      const wrappedDist = distToPlayer;

      if (wrappedDist < maxItemDist) {
        c.mesh.visible = true;
        c.mesh.position.y = c.baseY + Math.sin(tSec * 5 + c.dist) * 0.08;
        c.mesh.rotation.y = -c.yaw + tSec * 3.5;
      } else {
        c.mesh.visible = false;
      }
    });

    // --- Float & Spin fuel canisters dynamically ---
    this.fuels.forEach(f => {
      if (f.collected) {
        f.mesh.visible = false;
        return;
      }
      const distToPlayer = Math.abs(f.dist - this.trackDist);
      const wrappedDist = distToPlayer;

      if (wrappedDist < maxItemDist) {
        f.mesh.visible = true;
        f.mesh.position.y = f.baseY + Math.sin(tSec * 4.5 + f.dist) * 0.08;
        f.mesh.rotation.y = -f.yaw + tSec * 2.8; // beautiful slow spin
      } else {
        f.mesh.visible = false;
      }
    });

    // --- Update Boost Pad cooldowns and float/pulse animations ---
    this.boosts.forEach(b => {
      if (b.cooldownTimer > 0) {
        b.cooldownTimer -= dt;
        if (b.cooldownTimer <= 0) {
          b.cooldownTimer = 0;
          b.mesh.visible = true;
          b.mesh.scale.set(0.01, 0.01, 0.01);
        }
      }

      const distToPlayer = Math.abs(b.dist - this.trackDist);
      const wrappedDist = distToPlayer;

      if (wrappedDist < 350) {
        if (b.cooldownTimer > 0) {
          if (b.cooldownTimer < 0.5) {
            const s = (0.5 - b.cooldownTimer) / 0.5;
            b.mesh.scale.set(s, s, s);
            b.mesh.visible = true;
          } else {
            b.mesh.visible = false;
          }
        } else {
          b.mesh.visible = true;
          // Active floating, spinning, and size pulsing animation
          const pulse = 1.0 + Math.sin(tSec * 8 + b.dist) * 0.08;
          b.mesh.scale.set(pulse, pulse, pulse);
          b.mesh.position.y = b.baseY + Math.sin(tSec * 4 + b.dist) * 0.08; // smooth floating amplitude matching coins
          b.mesh.rotation.y = -b.yaw + tSec * 4.2; // active spinning around vertical axis!
        }
      } else {
        b.mesh.visible = false;
      }
    });

    // --- Send triggers to UI HUD ---
    if (this.isGameActive) {
      this.onUpdate(this.distance, this.speed, this.boostTimer, this.engineHealth, this.fuel);
    }

    // --- Update Water Splash & Bubble particles ---
    this.updateWaterSplash(dt);

    // --- Update Spark particles ---
    this.updateSparks(dt);

    // --- Dynamic FOV Warp-speed effect when boosting ---
    let targetFov = 72;
    if (this.isGameActive && this.boostTimer > 0) {
      targetFov = 86; // stretch fov to increase speed perception
    }
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * 0.12;
      this.camera.updateProjectionMatrix();
    }

    // --- Render WebGL scene ---
    this.renderer.render(this.scene, this.camera);
  };

  private updateDustParticles(dt: number) {
    // Only spawn if moving fast
    if (this.speed > 5.0 && !this.isCrashed) {
      const isOffroad = Math.abs(this.lane) > 1.0;
      // Spawn rate based on speed and offroad status (0% on-road to prevent white fog)
      const spawnChance = isOffroad ? (this.isMobile ? 0.35 : 0.75) : 0.0;
      const maxDust = this.isMobile ? 18 : 60;
      
      if (Math.random() < spawnChance && this.dustParticles.length < maxDust) {
        const carPt = this.getPointOnTrack(this.trackDist);
        
        // Spawn dust at both rear tires (located at relative Z = 1.32, X = +/-0.98)
        [-0.98, 0.98].forEach(localX => {
          const dirX = Math.sin(-carPt.yaw);
          const dirZ = -Math.cos(-carPt.yaw);
          
          const tireX = this.playerCarMesh.position.x + dirX * -1.32 + carPt.rightX * localX;
          const tireZ = this.playerCarMesh.position.z + dirZ * -1.32 + carPt.rightZ * localX;
          const tireY = this.playerCarMesh.position.y - 0.38; // place directly on the pavement/grass level
          
          const dustMat = isOffroad ? this.sharedDustMaterialOffroad : this.sharedDustMaterialTarmac;
          const dustSize = 0.16 + Math.random() * 0.18;
          const mesh = new THREE.Mesh(this.sharedDustGeometry, dustMat);
          mesh.scale.set(dustSize, dustSize, dustSize);
          mesh.position.set(tireX, tireY, tireZ);
          
          this.dustGroup.add(mesh);
          
          this.dustParticles.push({
            mesh,
            age: 0,
            maxAge: 0.5 + Math.random() * 0.4,
            velX: (Math.random() - 0.5) * 1.5 - dirX * (this.speed * 0.2),
            velY: 0.4 + Math.random() * 1.2,
            velZ: (Math.random() - 0.5) * 1.5 - dirZ * (this.speed * 0.2)
          });
        });
      }
    }

    // Update existing particles
    for (let i = this.dustParticles.length - 1; i >= 0; i--) {
      const p = this.dustParticles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.dustGroup.remove(p.mesh);
        this.dustParticles.splice(i, 1);
      } else {
        const ratio = p.age / p.maxAge;
        const scale = (1.0 - ratio) * 2.5;
        p.mesh.scale.set(scale, scale, scale);
        
        p.mesh.position.x += p.velX * dt;
        p.mesh.position.y += p.velY * dt;
        p.mesh.position.z += p.velZ * dt;
      }
    }
  }

  private spawnWaterSplash(x: number, y: number, z: number, speed: number) {
    const rawCount = 30 + Math.floor(speed * 0.8);
    const pCount = this.isMobile ? Math.min(rawCount, 12) : rawCount;
    
    for (let i = 0; i < pCount; i++) {
      const size = 0.12 + Math.random() * 0.32;
      const mesh = new THREE.Mesh(this.sharedWaterSplashGeometry, this.sharedSplashMaterial);
      mesh.scale.set(size, size, size);
      mesh.position.set(
        x + (Math.random() - 0.5) * 1.8,
        y + 0.1,
        z + (Math.random() - 0.5) * 1.8
      );
      this.waterSplashGroup.add(mesh);

      // Fan out upwards and outwards
      const angle = Math.random() * Math.PI * 2;
      const force = 2.5 + Math.random() * 11.5;
      const velX = Math.cos(angle) * force * 0.58;
      const velY = 4.0 + Math.random() * 13.0; // high upward fountain
      const velZ = Math.sin(angle) * force * 0.58;

      this.waterSplashParticles.push({
        mesh,
        velocity: new THREE.Vector3(velX, velY, velZ),
        age: 0,
        maxAge: 0.65 + Math.random() * 0.6,
        initialScale: 1.0
      });
    }
  }

  private spawnBubbles(x: number, y: number, z: number) {
    const pCount = 3 + Math.floor(Math.random() * 3);
    
    for (let i = 0; i < pCount; i++) {
      const size = 0.04 + Math.random() * 0.07;
      const mesh = new THREE.Mesh(this.sharedBubbleGeometry, this.sharedBubbleMaterial);
      mesh.scale.set(size, size, size);
      mesh.position.set(
        x + (Math.random() - 0.5) * 1.2,
        y + (Math.random() - 0.5) * 0.4,
        z + (Math.random() - 0.5) * 1.2
      );
      this.waterSplashGroup.add(mesh);

      this.waterSplashParticles.push({
        mesh,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          1.0 + Math.random() * 1.4, // rise
          (Math.random() - 0.5) * 0.5
        ),
        age: 0,
        maxAge: 0.4 + Math.random() * 0.45,
        initialScale: 1.0
      });
    }
  }

  private updateWaterSplash(dt: number) {
    for (let i = this.waterSplashParticles.length - 1; i >= 0; i--) {
      const p = this.waterSplashParticles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.waterSplashGroup.remove(p.mesh);
        this.waterSplashParticles.splice(i, 1);
      } else {
        const ratio = p.age / p.maxAge;
        
        // Gravity applies to splashes but not as much to floating bubbles
        const isBubble = p.velocity.y < 3.0 && p.mesh.scale.x < 0.15; // bubble heuristic
        if (!isBubble) {
          p.velocity.y -= 19.6 * dt; // gravity
        }

        p.mesh.position.addScaledVector(p.velocity, dt);

        // Scale down
        const scale = p.initialScale * (1.0 - ratio);
        p.mesh.scale.set(scale, scale, scale);
      }
    }
  }

  private spawnSparks(x: number, y: number, z: number, count: number = 25) {
    const actualCount = this.isMobile ? Math.min(count, 8) : count;
    for (let i = 0; i < actualCount; i++) {
      const mat = Math.random() > 0.3 ? this.sharedSparkMaterialYellow : this.sharedSparkMaterialOrange;
      const size = 0.08 + Math.random() * 0.14;
      const mesh = new THREE.Mesh(this.sharedSparkGeometry, mat);
      mesh.scale.set(size, size, size);
      mesh.position.set(
        x + (Math.random() - 0.5) * 0.8,
        y + (Math.random() - 0.5) * 0.4,
        z + (Math.random() - 0.5) * 0.8
      );
      this.scene.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const speed = 5.0 + Math.random() * 15.0;
      const velX = Math.cos(angle) * speed;
      const velY = 3.0 + Math.random() * 10.0;
      const velZ = Math.sin(angle) * speed;

      this.sparkParticles.push({
        mesh,
        velocity: new THREE.Vector3(velX, velY, velZ),
        age: 0,
        maxAge: 0.35 + Math.random() * 0.4,
        size
      });
    }
  }

  private updateSparks(dt: number) {
    for (let i = this.sparkParticles.length - 1; i >= 0; i--) {
      const p = this.sparkParticles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.scene.remove(p.mesh);
        this.sparkParticles.splice(i, 1);
      } else {
        const ratio = p.age / p.maxAge;
        p.velocity.y -= 25.0 * dt; // gravity pulling sparks down

        p.mesh.position.addScaledVector(p.velocity, dt);

        // Sparks shrink quickly
        const scale = 1.0 - ratio;
        p.mesh.scale.set(scale, scale, scale);
      }
    }
  }

  private updateEngineDamageEffects(dt: number, tSec: number) {
    if (!this.isGameActive || this.isCrashed) return;

    // Only show smoke if health is less than 100%
    if (this.engineHealth < 100) {
      // Determine spark frequency based on engine damage severity
      const damageRatio = 1.0 - (this.engineHealth / 100.0);
      const sparksSpawnChance = damageRatio > 0.65 ? (damageRatio - 0.65) * 0.25 : 0;
      
      const carPt = this.getPointOnTrack(this.trackDist);
      const dirX = Math.sin(-carPt.yaw);
      const dirZ = -Math.cos(-carPt.yaw);
      
      const hoodX = this.playerCarMesh.position.x + dirX * 1.25;
      const hoodY = this.playerCarMesh.position.y + 0.15;
      const hoodZ = this.playerCarMesh.position.z + dirZ * 1.25;

      if (Math.random() < sparksSpawnChance) {
        this.spawnSparks(hoodX, hoodY, hoodZ, Math.floor(Math.random() * 2) + 1);
      }
    }
  }

  private triggerCrash(hitObstacle?: any) {
    if (this.isCrashed) return;
    this.isCrashed = true;
    this.isGameActive = false;
    this.playerCarMesh.visible = true; // Ensure fully visible on crash
    
    // Stop engine sound, but keep background music
    SynthAudio.stopEngine();
    SynthAudio.playCrash();

    // Start falling physics sequence
    this.isFallingIntoSea = true;
    this.hasSplashed = false;
    this.splashTimer = 0;
    this.playerCarMesh.scale.set(1, 1, 1);

    const carPt = this.getPointOnTrack(this.trackDist);
    
    // Set 3D starting position from current car mesh coordinates
    this.fallPosX = this.playerCarMesh.position.x;
    this.fallPosY = this.playerCarMesh.position.y;
    this.fallPosZ = this.playerCarMesh.position.z;

    // Heading calculation from track segment yaw
    const yaw = carPt.yaw;
    const fwdX = Math.sin(-yaw);
    const fwdZ = -Math.cos(-yaw);

    if (hitObstacle) {
      // --- REALISTIC ELASTIC HIGH-IMPACT COLLISION ---
      const impactSpeed = this.speed;
      
      // Bounce velocity: recoil backward and sideways away from the lane of the hit car
      const recoilFwd = -0.45; // recoil multiplier
      const recoilX = fwdX * impactSpeed * recoilFwd;
      const recoilZ = fwdZ * impactSpeed * recoilFwd;
      
      const bounceSide = Math.sign(this.lane - hitObstacle.lane) || (Math.random() > 0.5 ? 1 : -1);
      const sideForce = 15.0 + Math.random() * 10.0;

      this.fallVelX = recoilX + carPt.rightX * bounceSide * sideForce;
      this.fallVelY = 7.5 + Math.random() * 5.5; // popped up in the air due to high impact!
      this.fallVelZ = recoilZ + carPt.rightZ * bounceSide * sideForce;

      // Tumbling rotations for high impact wreck
      this.fallRotPitch = 0.15 * (Math.random() - 0.5);
      this.fallRotRoll = this.steerInput * -0.25;
      this.fallRotYaw = -yaw;

      this.fallRotVelPitch = (Math.random() - 0.5) * 11.0; // intense pitch flip
      this.fallRotVelRoll = -bounceSide * (10.0 + Math.random() * 8.0); // side roll
      this.fallRotVelYaw = (Math.random() - 0.5) * 14.0; // heavy spinout spin

      // Spawn spectacular metal sparks at the front bumper (impact point)
      const impactPtX = this.playerCarMesh.position.x + fwdX * 2.0;
      const impactPtY = this.playerCarMesh.position.y + 0.3;
      const impactPtZ = this.playerCarMesh.position.z + fwdZ * 2.0;
      this.spawnSparks(impactPtX, impactPtY, impactPtZ, 55);
    } else {
      // --- DRIFTING/FALLING OFF THE CLIFF EDGE ---
      // Initial forward momentum is directly related to current speed
      this.fallVelX = fwdX * this.speed * 0.95;
      this.fallVelY = Math.max(3.2, this.speed * 0.18); // give some nice upward pop for dramatic airborne arcs!
      this.fallVelZ = fwdZ * this.speed * 0.95;

      // Lateral launch momentum based on steering angle and which side they crashed
      const sideSign = this.lane !== 0 ? Math.sign(this.lane) : (this.steerInput !== 0 ? Math.sign(this.steerInput) : (Math.random() > 0.5 ? 1 : -1));
      const launchForce = 10.5 + Math.random() * 7.5;

      // Push the car laterally off the side of the clifftop/bridge
      this.fallVelX += carPt.rightX * sideSign * launchForce;
      this.fallVelZ += carPt.rightZ * sideSign * launchForce;

      // Set initial 3D rotation angles
      this.fallRotPitch = 0.05 * (Math.random() - 0.5);
      this.fallRotRoll = this.steerInput * -0.15;
      this.fallRotYaw = -yaw;

      // Set spectacular tumbling 3D rotational rates
      this.fallRotVelPitch = (Math.random() - 0.5) * 6.5;
      // Spin/roll off the cliff side
      this.fallRotVelRoll = -sideSign * (7.5 + Math.random() * 6.0);
      this.fallRotVelYaw = (Math.random() - 0.5) * 4.5;

      // Sparks from scraping the guardrails on the side
      const sideOffset = sideSign * HALF_ROAD * 0.85;
      const guardrailX = carPt.x + carPt.rightX * sideOffset;
      const guardrailZ = carPt.z + carPt.rightZ * sideOffset;
      this.spawnSparks(guardrailX, this.playerCarMesh.position.y, guardrailZ, 35);
    }
  }

  private handleResize = () => {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  public destroy() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
    
    // Clean up WebGL resources
    if (this.renderer) {
      this.renderer.dispose();
    }
    
    this.sceneryGroup.clear();
    this.playerCarMesh.clear();
    
    // Clean up dust particles
    if (this.dustGroup) {
      for (let i = this.dustGroup.children.length - 1; i >= 0; i--) {
        const child = this.dustGroup.children[i] as THREE.Mesh;
        this.dustGroup.remove(child);
        if (Array.isArray(child.material)) {
          child.material.forEach(m => m.dispose());
        } else {
          child.material.dispose();
        }
      }
      this.scene.remove(this.dustGroup);
    }
    this.dustParticles = [];

    // Clean up water splash/bubble particles
    if (this.waterSplashGroup) {
      for (let i = this.waterSplashGroup.children.length - 1; i >= 0; i--) {
        const child = this.waterSplashGroup.children[i] as THREE.Mesh;
        this.waterSplashGroup.remove(child);
        if (Array.isArray(child.material)) {
          child.material.forEach(m => m.dispose());
        } else {
          child.material.dispose();
        }
      }
      this.scene.remove(this.waterSplashGroup);
    }
    this.waterSplashParticles = [];

    // Clean up spark particles
    this.sparkParticles.forEach(p => {
      this.scene.remove(p.mesh);
      if (Array.isArray(p.mesh.material)) {
        p.mesh.material.forEach(m => m.dispose());
      } else {
        p.mesh.material.dispose();
      }
    });
    this.sparkParticles = [];

    // Clean up static shared geometries
    if (this.sharedSparkGeometry) this.sharedSparkGeometry.dispose();
    if (this.sharedDustGeometry) this.sharedDustGeometry.dispose();
    if (this.sharedWaterSplashGeometry) this.sharedWaterSplashGeometry.dispose();
    if (this.sharedBubbleGeometry) this.sharedBubbleGeometry.dispose();

    this.obstacles.forEach(o => {
      this.scene.remove(o.mesh);
      o.mesh.traverse((child: any) => {
        if (child.isMesh) {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach((m: any) => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        }
      });
    });
    this.obstacles = [];

    this.coins.forEach(c => {
      this.scene.remove(c.mesh);
    });
    this.coins = [];

    if (this.coinGeometry) {
      this.coinGeometry.dispose();
      this.coinGeometry = null;
    }
    if (this.coinMaterial) {
      this.coinMaterial.dispose();
      this.coinMaterial = null;
    }

    this.boosts.forEach(b => {
      this.scene.remove(b.mesh);
    });
    this.boosts = [];

    this.fuels.forEach(f => {
      this.scene.remove(f.mesh);
      f.mesh.traverse((child: any) => {
        if (child.isMesh) {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (Array.isArray(child.material)) {
              child.material.forEach((m: any) => m.dispose());
            } else {
              child.material.dispose();
            }
          }
        }
      });
    });
    this.fuels = [];

    if (this.boostGeometry) {
      this.boostGeometry.dispose();
      this.boostGeometry = null;
    }
    if (this.boostMaterial) {
      this.boostMaterial.dispose();
      this.boostMaterial = null;
    }

    if (this.rainSegments) {
      this.scene.remove(this.rainSegments);
      if (this.rainSegments.geometry) this.rainSegments.geometry.dispose();
      if (this.rainSegments.material) {
        if (Array.isArray(this.rainSegments.material)) {
          this.rainSegments.material.forEach((m: any) => m.dispose());
        } else {
          (this.rainSegments.material as THREE.Material).dispose();
        }
      }
      this.rainSegments = null;
    }

    // Clean up visual sun resources
    if (this.sunVisualGroup) {
      this.sunVisualGroup.traverse((child: any) => {
        if (child instanceof THREE.Sprite) {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (child.material.map) child.material.map.dispose();
            child.material.dispose();
          }
        }
      });
      this.scene.remove(this.sunVisualGroup);
      this.sunVisualGroup = null;
    }

    // Clean up visual moon resources
    if (this.moonVisualGroup) {
      this.moonVisualGroup.traverse((child: any) => {
        if (child instanceof THREE.Sprite) {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            if (child.material.map) child.material.map.dispose();
            child.material.dispose();
          }
        }
      });
      this.scene.remove(this.moonVisualGroup);
      this.moonVisualGroup = null;
    }

    this.splashSprites = [];
  }
}

import React, { useState, useEffect, useRef } from 'react';
import coastalSunsetCarImg from './assets/images/coastal_sunset_car_1784751714172.jpg';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Award,
  Car,
  Sun,
  Moon,
  Compass,
  Check,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Smartphone,
  Keyboard,
  Sparkles,
  Zap,
  RotateCw,
  Gamepad2,
  Camera,
  Coins,
  CloudRain,
  CloudLightning,
  Snowflake,
  Trees,
  Sprout,
  Wind,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Shield,
  Activity,
  AlertTriangle,
  Sunset,
  Fuel,
  CloudSun,
  Palette,
  Settings,
  Music,
  Sliders,
  X,
  Upload,
  Radio,
  Disc,
  Trash2
} from 'lucide-react';
import { GameEngine, CAR_COLORS, CAR_FINISHES, THEMES } from './gameEngine';
import { ThemeId, CarColorId, CarFinishId, GameState, HighScore } from './types';
import { SynthAudio } from './audio';
import { motion } from 'motion/react';

// Pricing for each paint color coating
const COLOR_PRICES: Record<CarColorId, number> = {
  blue: 0,            // Starter
  white: 0,           // Starter
  carbon: 5000,       // Sleek Stealth
  green: 6000,        // Acid Speedster
  orange: 7000,       // Sunset Racer
  pink: 8000,         // Cyber Punk
  purple: 9000,       // Plasma Wave
  mint: 10000,        // Glacier Frost
  lemon: 12000,       // Volt Lightning
  crimson: 14000,     // Crimson Flare
  gold: 16000,        // Premium Chrome Gold
  ruby: 18000,        // Imperial Ruby
  cyan: 20000,        // Hyper Cyan
  bronze: 22000,      // Liquid Bronze
  midnight: 25000,    // Midnight Navy
  emerald: 28000,     // Cyber Emerald
  copper: 30000,      // Metallic Copper
  lavender: 35000,    // Vapor Lavender
  titanium: 40000,    // Gunmetal Titanium
  sunset_orange: 45000, // Searing Orange
  neon_yellow: 50000  // Hyper Lime
};

// Pricing for each surface finish texture (Material Shaders)
const FINISH_PRICES: Record<CarFinishId, number> = {
  metallic: 0,    // Starter
  glossy: 0,      // Starter
  matte: 20000,   // Modern Stealth Matte
  pearl: 25000,   // Iridescent Pearl
  chrome: 30000,  // Premium Liquid Chrome
};

// Pricing for each climate theme (Starting 5 free, rest from 10,000 coins)
const THEME_PRICES: Record<ThemeId, number> = {
  day: 0,         // Starter 1
  sunset: 0,      // Starter 2
  sea: 0,         // Starter 3
  night: 0,       // Starter 4
  rain: 0,        // Starter 5
  storm: 10000,   // Thunder Storm
  snow: 12000,    // Snow Fall
  forest: 14000,  // Pine Forest
  jungle: 16000,  // Dense Jungle
  sand: 18000,    // Sand Storm
  tunnel: 20000,  // Tunnel Night
  cyberpunk: 22000,// Cyber Neon City
  autumn: 25000,  // Maple Valley
  aurora: 28000,  // Aurora Borealis
  volcano: 30000, // Magma Pass
  cherry: 32000,  // Sakura Highway
  canyon: 35000,  // Grand Canyon
  twilight: 38000,// Lavender Dusk
  glacier: 40000, // Frozen Tundra
  oasis: 45000,   // Palm Oasis
  sci_fi: 50000,  // Cosmic Void
};

export default function App() {
  // Game Configuration State
  const [gameState, setGameState] = useState<GameState>('menu');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeId>('day');
  const [carColor, setCarColor] = useState<CarColorId>('blue');
  const [carFinish, setCarFinish] = useState<CarFinishId>('metallic');
  const [crtFilter, setCrtFilter] = useState<boolean>(false); // Clear 3D screen by default
  const [controlMode, setControlMode] = useState<'tilt' | 'touch'>(() => {
    // Detect mobile orientation capabilities roughly
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    return isMobile ? 'tilt' : 'touch';
  });
  
  // Audio state
  const [audioMuted, setAudioMuted] = useState(false);

  // Settings & Music State
  const DEFAULT_SOUNDTRACK = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(() => {
    const val = localStorage.getItem('racing_music_enabled');
    return val !== null ? val === 'true' : true;
  });
  const [musicVolume, setMusicVolume] = useState<number>(() => {
    const val = localStorage.getItem('racing_music_volume');
    return val !== null ? Number(val) : 0.6;
  });
  const [customMusicUrl, setCustomMusicUrl] = useState<string | null>(DEFAULT_SOUNDTRACK);
  const [customMusicName, setCustomMusicName] = useState<string | null>('Racing Theme (Loop)');

  // Touch Sound SFX State
  const [touchSfxEnabled, setTouchSfxEnabled] = useState<boolean>(() => {
    const val = localStorage.getItem('racing_touch_sfx_enabled');
    return val !== null ? val === 'true' : true;
  });

  useEffect(() => {
    localStorage.setItem('racing_touch_sfx_enabled', String(touchSfxEnabled));
  }, [touchSfxEnabled]);

  // Global user gesture listener to unlock Web Audio API & Audio Elements on first user interaction
  useEffect(() => {
    const handleGesture = () => {
      SynthAudio.resumeOrUnlock();
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  // Global UI Touch Click Sound Listener
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      SynthAudio.resumeOrUnlock();
      if (!touchSfxEnabled || audioMuted) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.closest('button') ||
          target.closest('a') ||
          target.closest('[role="button"]') ||
          target.closest('input') ||
          target.closest('select') ||
          target.closest('label'))
      ) {
        SynthAudio.playTouchSound();
      }
    };

    window.addEventListener('click', handleGlobalClick, true);
    return () => {
      window.removeEventListener('click', handleGlobalClick, true);
    };
  }, [touchSfxEnabled, audioMuted]);

  // Sync music settings with SynthAudio engine
  useEffect(() => {
    localStorage.setItem('racing_music_enabled', String(musicEnabled));
    localStorage.setItem('racing_music_volume', String(musicVolume));

    SynthAudio.setMusicVolume(musicVolume);

    if (musicEnabled) {
      const targetUrl = customMusicUrl || DEFAULT_SOUNDTRACK;
      SynthAudio.setCustomAudioUrl(targetUrl);
      SynthAudio.startMusic(targetUrl);
    } else {
      SynthAudio.stopMusic();
    }
  }, [musicEnabled, musicVolume, customMusicUrl]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (customMusicUrl && customMusicUrl !== DEFAULT_SOUNDTRACK) {
        URL.revokeObjectURL(customMusicUrl);
      }
      const objectUrl = URL.createObjectURL(file);
      setCustomMusicUrl(objectUrl);
      setCustomMusicName(file.name);
      setMusicEnabled(true);
    }
  };

  const handleRemoveCustomMusic = () => {
    if (customMusicUrl && customMusicUrl !== DEFAULT_SOUNDTRACK) {
      URL.revokeObjectURL(customMusicUrl);
    }
    setCustomMusicUrl(DEFAULT_SOUNDTRACK);
    setCustomMusicName('Racing Theme (Loop)');
  };

  // Camera state (defaults to TPP 'chase' view)
  const [cameraMode, setCameraMode] = useState<'chase' | 'front'>('chase');

  // Score stats
  const [bestScore, setBestScore] = useState<number>(() => {
    return Number(localStorage.getItem('racing_best_score') || '0');
  });
  const [highScores, setHighScores] = useState<HighScore[]>(() => {
    try {
      const stored = localStorage.getItem('racing_high_scores');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Coins & Garage Customization Shop State
  const [totalCoins, setTotalCoins] = useState<number>(() => {
    return Number(localStorage.getItem('racing_total_coins') || '0');
  });

  const [lastRunCoins, setLastRunCoins] = useState<number>(() => {
    return Number(localStorage.getItem('racing_last_run_coins') || '0');
  });

  const [purchasedColors, setPurchasedColors] = useState<CarColorId[]>(() => {
    const starterColors: CarColorId[] = ['blue', 'white'];
    try {
      const stored = localStorage.getItem('racing_purchased_colors');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          if (parsed.length > 5) {
            localStorage.setItem('racing_purchased_colors', JSON.stringify(starterColors));
            return starterColors;
          }
          return Array.from(new Set([...starterColors, ...parsed]));
        }
      }
      return starterColors;
    } catch {
      return starterColors;
    }
  });

  const [purchasedFinishes, setPurchasedFinishes] = useState<CarFinishId[]>(() => {
    const starterFinishes: CarFinishId[] = ['metallic', 'glossy'];
    try {
      const stored = localStorage.getItem('racing_purchased_finishes');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          if (parsed.length > 2) {
            localStorage.setItem('racing_purchased_finishes', JSON.stringify(starterFinishes));
            return starterFinishes;
          }
          return Array.from(new Set([...starterFinishes, ...parsed]));
        }
      }
      return starterFinishes;
    } catch {
      return starterFinishes;
    }
  });

  const [purchasedThemes, setPurchasedThemes] = useState<ThemeId[]>(() => {
    const starterThemes: ThemeId[] = ['day', 'sunset', 'sea', 'night', 'rain'];
    try {
      const stored = localStorage.getItem('racing_purchased_themes');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          if (parsed.length > 5) {
            localStorage.setItem('racing_purchased_themes', JSON.stringify(starterThemes));
            return starterThemes;
          }
          return Array.from(new Set([...starterThemes, ...parsed]));
        }
      }
      return starterThemes;
    } catch {
      return starterThemes;
    }
  });

  const [shopError, setShopError] = useState<string | null>(null);

  const [bonusClaimed, setBonusClaimed] = useState<boolean>(() => {
    return localStorage.getItem('racing_bonus_claimed') === 'true';
  });

  // Selector dropdown toggles (visible by default to welcome users, toggleable on click)
  const [showColorSelector, setShowColorSelector] = useState<boolean>(true);
  const [showFinishSelector, setShowFinishSelector] = useState<boolean>(true);
  const [showWeatherSelector, setShowWeatherSelector] = useState<boolean>(true);
  const [customTab, setCustomTab] = useState<'weather' | 'color' | 'finish' | null>(null);

  // Automatically clear shop messages after 3.5 seconds
  useEffect(() => {
    if (shopError) {
      const timer = setTimeout(() => setShopError(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [shopError]);

  // Smartphone Orientation Locking/Notification State & Effects
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMenuPanels, setShowMenuPanels] = useState<boolean>(true);

  useEffect(() => {
    const checkOrientation = () => {
      // Automatically force horizontal mode by enabling the rotation wrapper if height > width
      const isPortrait = window.innerHeight > window.innerWidth;
      setIsPortraitMobile(isPortrait);
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 50);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 150);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    document.addEventListener('webkitfullscreenchange', handleFsChange);
    document.addEventListener('mozfullscreenchange', handleFsChange);
    document.addEventListener('MSFullscreenChange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      document.removeEventListener('webkitfullscreenchange', handleFsChange);
      document.removeEventListener('mozfullscreenchange', handleFsChange);
      document.removeEventListener('MSFullscreenChange', handleFsChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        const element = document.documentElement;
        if (element.requestFullscreen) {
          await element.requestFullscreen();
        } else if ((element as any).webkitRequestFullscreen) {
          await (element as any).webkitRequestFullscreen();
        } else if ((element as any).msRequestFullscreen) {
          await (element as any).msRequestFullscreen();
        }
        
        if (screen.orientation && 'lock' in screen.orientation) {
          try {
            await (screen.orientation as any).lock('landscape');
          } catch (oErr) {
            console.warn("Orientation lock error:", oErr);
          }
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if ((document as any).webkitExitFullscreen) {
          await (document as any).webkitExitFullscreen();
        } else if ((document as any).msExitFullscreen) {
          await (document as any).msExitFullscreen();
        }
      }
    } catch (err) {
      console.warn("Fullscreen request error:", err);
    }
  };

  const handleRequestLandscape = async () => {
    await toggleFullscreen();
  };

  const handlePurchaseColor = (colId: CarColorId) => {
    if (gameState === 'playing') {
      return;
    }
    const price = COLOR_PRICES[colId];
    if (purchasedColors.includes(colId)) {
      setCarColor(colId);
      return;
    }

    if (totalCoins >= price) {
      const updatedCoins = totalCoins - price;
      const updatedColors = [...purchasedColors, colId];
      
      setTotalCoins(updatedCoins);
      setPurchasedColors(updatedColors);
      setCarColor(colId);

      localStorage.setItem('racing_total_coins', String(updatedCoins));
      localStorage.setItem('racing_purchased_colors', JSON.stringify(updatedColors));
      
      try {
        SynthAudio.playCoinCollect();
      } catch (e) {
        console.warn(e);
      }
    } else {
      setShopError(`Need 🪙${price - totalCoins} more coins for ${CAR_COLORS[colId].name}!`);
    }
  };

  const handlePurchaseFinish = (finId: CarFinishId) => {
    if (gameState === 'playing') {
      return;
    }
    const price = FINISH_PRICES[finId];
    if (purchasedFinishes.includes(finId)) {
      setCarFinish(finId);
      return;
    }

    if (totalCoins >= price) {
      const updatedCoins = totalCoins - price;
      const updatedFinishes = [...purchasedFinishes, finId];
      
      setTotalCoins(updatedCoins);
      setPurchasedFinishes(updatedFinishes);
      setCarFinish(finId);

      localStorage.setItem('racing_total_coins', String(updatedCoins));
      localStorage.setItem('racing_purchased_finishes', JSON.stringify(updatedFinishes));
      
      try {
        SynthAudio.playCoinCollect();
      } catch (e) {
        console.warn(e);
      }
    } else {
      setShopError(`Need 🪙${price - totalCoins} more coins for ${CAR_FINISHES[finId].name}!`);
    }
  };

  const handlePurchaseTheme = (themeId: ThemeId) => {
    if (gameState === 'playing') {
      return;
    }
    const price = THEME_PRICES[themeId];
    if (purchasedThemes.includes(themeId)) {
      setTheme(themeId);
      return;
    }

    if (totalCoins >= price) {
      const updatedCoins = totalCoins - price;
      const updatedThemes = [...purchasedThemes, themeId];
      
      setTotalCoins(updatedCoins);
      setPurchasedThemes(updatedThemes);
      setTheme(themeId);

      localStorage.setItem('racing_total_coins', String(updatedCoins));
      localStorage.setItem('racing_purchased_themes', JSON.stringify(updatedThemes));
      
      try {
        SynthAudio.playCoinCollect();
      } catch (e) {
        console.warn(e);
      }
    } else {
      setShopError(`Need 🪙${price - totalCoins} more coins for ${THEMES[themeId].name}!`);
    }
  };

  const handleClaimBonus = () => {
    if (bonusClaimed) return;
    setTotalCoins(prev => {
      const updated = prev + 100;
      localStorage.setItem('racing_total_coins', String(updated));
      return updated;
    });
    setBonusClaimed(true);
    localStorage.setItem('racing_bonus_claimed', 'true');
    try {
      SynthAudio.playCoinCollect();
    } catch (e) {}
  };

  // Reference hooks for 60fps high performance DOM updates (bypassing React re-renders)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const speedTextRef = useRef<HTMLSpanElement | null>(null);
  const speedBarRef = useRef<HTMLDivElement | null>(null);
  const distanceTextRef = useRef<HTMLSpanElement | null>(null);
  const coinsTextRef = useRef<HTMLSpanElement | null>(null);
  const tiltDotRef = useRef<HTMLDivElement | null>(null);
  const boostIndicatorRef = useRef<HTMLDivElement | null>(null);
  const boostTimerRef = useRef<HTMLSpanElement | null>(null);
  const boostCircleRef = useRef<SVGCircleElement | null>(null);
  const motionBlurOverlayRef = useRef<HTMLDivElement | null>(null);
  const speedLinesCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Engine health and visual damage refs
  const engineHealthTextRef = useRef<HTMLSpanElement | null>(null);
  const engineHealthBarRef = useRef<HTMLDivElement | null>(null);
  const damageFlashOverlayRef = useRef<HTMLDivElement | null>(null);
  const criticalWarningRef = useRef<HTMLDivElement | null>(null);

  // Fuel HUD refs
  const fuelTextRef = useRef<HTMLSpanElement | null>(null);
  const fuelBarRef = useRef<HTMLDivElement | null>(null);
  const fuelLowWarningRef = useRef<HTMLDivElement | null>(null);

  // Health damage shaking state
  const [hudShaking, setHudShaking] = useState(false);
  const [shoutMessage, setShoutMessage] = useState<string | null>(null);

  const coinsRef = useRef<number>(0);

  // Touch controls drag tracking
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(0);
  const latestSteer = useRef(0);
  const steeringTouchId = useRef<number | null>(null);

  // Keep latest state values in refs to avoid stale closures in engine callbacks
  const gameStateRef = useRef(gameState);
  const controlModeRef = useRef(controlMode);
  const bestScoreRef = useRef(bestScore);
  const carColorRef = useRef(carColor);
  const carFinishRef = useRef(carFinish);
  const themeRef = useRef(theme);
  const highScoresRef = useRef(highScores);

  useEffect(() => { gameStateRef.current = gameState; }, [gameState]);
  useEffect(() => { controlModeRef.current = controlMode; }, [controlMode]);
  useEffect(() => { bestScoreRef.current = bestScore; }, [bestScore]);
  useEffect(() => { carColorRef.current = carColor; }, [carColor]);
  useEffect(() => { carFinishRef.current = carFinish; }, [carFinish]);
  useEffect(() => { themeRef.current = theme; }, [theme]);
  useEffect(() => { highScoresRef.current = highScores; }, [highScores]);

  // Load Highscores
  useEffect(() => {
    const savedBest = localStorage.getItem('racing_best_score');
    if (savedBest) setBestScore(Number(savedBest));
  }, []);

  // Initialize and clean up Game Engine (only runs once on mount)
  useEffect(() => {
    if (!canvasRef.current) return;

    // Callbacks from Game Loop
    const handleEngineUpdate = (distance: number, speed: number, boostTimer?: number, engineHealth?: number, fuel?: number) => {
      const kmh = Math.round(speed * 1.55);
      const speedRatio = Math.max(0, Math.min(1.2, speed / 62.0)); // 62 is MAX_SPEED in engine

      // Direct fast DOM manipulation (avoids React virtual DOM overhead at 60fps)
      if (speedTextRef.current) {
        speedTextRef.current.innerText = String(kmh);
      }
      if (speedBarRef.current) {
        // Map speed to sequential 5-speed gear transmission RPM for realism
        const { rpm } = SynthAudio.getRPMAndGear(speed / 62.0);
        speedBarRef.current.style.width = `${Math.min(100, rpm * 100)}%`;
      }
      if (distanceTextRef.current) {
        distanceTextRef.current.innerText = `${Math.floor(distance)} m`;
      }
      if (tiltDotRef.current && engineRef.current) {
        // Update tilt gauge alignment dot
        const steerPercent = 50 + engineRef.current.steerInput * 40;
        tiltDotRef.current.style.left = `${steerPercent}%`;
      }
      if (boostIndicatorRef.current && boostTimerRef.current) {
        if (boostTimer && boostTimer > 0) {
          boostIndicatorRef.current.style.opacity = '1';
          boostIndicatorRef.current.style.transform = 'translateY(0) scale(1)';
          boostTimerRef.current.innerText = boostTimer.toFixed(1);

          if (boostCircleRef.current) {
            // Circle radius is 18, so circumference is ~113.
            const maxDuration = 3.0;
            const ratio = Math.max(0, Math.min(1, boostTimer / maxDuration));
            const offset = 113 * (1 - ratio);
            boostCircleRef.current.style.strokeDashoffset = String(offset);
          }
        } else {
          boostIndicatorRef.current.style.opacity = '0';
          boostIndicatorRef.current.style.transform = 'translateY(-10px) scale(0.95)';
        }
      }

      // Direct fast DOM manipulation for engine health
      if (engineHealth !== undefined) {
        const roundedHealth = Math.round(engineHealth);
        if (engineHealthTextRef.current) {
          engineHealthTextRef.current.innerText = `${roundedHealth}%`;
        }
        if (engineHealthBarRef.current) {
          engineHealthBarRef.current.style.width = `${roundedHealth}%`;
          
          // Dynamic colors depending on health severity
          if (roundedHealth > 65) {
            engineHealthBarRef.current.style.backgroundColor = '#10b981'; // emerald-500
            engineHealthBarRef.current.style.boxShadow = '0 0 10px rgba(16, 185, 129, 0.5)';
          } else if (roundedHealth > 35) {
            engineHealthBarRef.current.style.backgroundColor = '#f59e0b'; // amber-500
            engineHealthBarRef.current.style.boxShadow = '0 0 10px rgba(245, 158, 11, 0.5)';
          } else {
            engineHealthBarRef.current.style.backgroundColor = '#ef4444'; // red-500
            engineHealthBarRef.current.style.boxShadow = '0 0 12px rgba(239, 68, 68, 0.8)';
          }
        }
        
        // Critical Engine Warning Indicator Overlay
        if (criticalWarningRef.current) {
          if (roundedHealth > 0 && roundedHealth <= 35) {
            criticalWarningRef.current.style.opacity = '1';
            criticalWarningRef.current.style.pointerEvents = 'auto';
            // Flashing text based on timestamp to maintain performance
            const flash = Math.floor(Date.now() / 250) % 2 === 0;
            criticalWarningRef.current.style.color = flash ? '#ef4444' : '#f59e0b';
          } else {
            criticalWarningRef.current.style.opacity = '0';
            criticalWarningRef.current.style.pointerEvents = 'none';
          }
        }
      }

      // Direct fast DOM manipulation for fuel level
      if (fuel !== undefined) {
        const roundedFuel = Math.round(fuel);
        if (fuelTextRef.current) {
          fuelTextRef.current.innerText = `${roundedFuel}%`;
        }
        if (fuelBarRef.current) {
          fuelBarRef.current.style.width = `${roundedFuel}%`;

          // Professional colors: Dark Blue (requested theme) for high, amber for caution, pulsing crimson red for empty warning!
          if (roundedFuel > 50) {
            fuelBarRef.current.style.backgroundColor = '#1e3a8a'; // Professional Dark blue (blue-900)
            fuelBarRef.current.style.boxShadow = '0 0 10px rgba(30, 58, 138, 0.5)';
          } else if (roundedFuel > 25) {
            fuelBarRef.current.style.backgroundColor = '#f59e0b'; // amber-500
            fuelBarRef.current.style.boxShadow = '0 0 10px rgba(245, 158, 11, 0.5)';
          } else {
            fuelBarRef.current.style.backgroundColor = '#ef4444'; // red-500
            fuelBarRef.current.style.boxShadow = '0 0 12px rgba(239, 68, 68, 0.8)';
          }
        }

        // Low Fuel Flashing Warning Ref
        if (fuelLowWarningRef.current) {
          if (roundedFuel > 0 && roundedFuel <= 25) {
            fuelLowWarningRef.current.style.opacity = '1';
            fuelLowWarningRef.current.style.pointerEvents = 'auto';
            const flash = Math.floor(Date.now() / 250) % 2 === 0;
            fuelLowWarningRef.current.style.color = flash ? '#ef4444' : '#f59e0b';
          } else {
            fuelLowWarningRef.current.style.opacity = '0';
            fuelLowWarningRef.current.style.pointerEvents = 'none';
          }
        }
      }

      // --- 3D High-Speed Motion Blur / Tunnel Vision Post-Processing Overlay ---
      const isMobileDevice = typeof navigator !== 'undefined' && (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        ('ontouchstart' in window && window.innerWidth < 1024)
      );

      if (motionBlurOverlayRef.current) {
        if (speedRatio > 0.18) {
          const intensity = (speedRatio - 0.18) / 0.82; // Normalized speed-blur factor (0 to 1+)
          const blurAmt = isMobileDevice ? 0 : intensity * 11.0; // Bypass heavy GPU backdrop blur pass on mobile
          const centerRadius = Math.max(30, 68 - intensity * 26); // Center viewport focus remains sharp
          const outerRadius = Math.max(65, 100 - intensity * 18); // Peripheral blurring transition

          motionBlurOverlayRef.current.style.opacity = String(Math.min(0.95, intensity * 0.9));
          if (!isMobileDevice) {
            motionBlurOverlayRef.current.style.backdropFilter = `blur(${blurAmt.toFixed(1)}px)`;
            motionBlurOverlayRef.current.style.WebkitBackdropFilter = `blur(${blurAmt.toFixed(1)}px)`;
          } else {
            motionBlurOverlayRef.current.style.backdropFilter = 'none';
            motionBlurOverlayRef.current.style.WebkitBackdropFilter = 'none';
          }
          motionBlurOverlayRef.current.style.maskImage = `radial-gradient(circle at 50% 45%, transparent ${centerRadius.toFixed(1)}%, black ${outerRadius.toFixed(1)}%)`;
          motionBlurOverlayRef.current.style.WebkitMaskImage = `radial-gradient(circle at 50% 45%, transparent ${centerRadius.toFixed(1)}%, black ${outerRadius.toFixed(1)}%)`;
        } else {
          motionBlurOverlayRef.current.style.opacity = '0';
          motionBlurOverlayRef.current.style.backdropFilter = 'none';
          motionBlurOverlayRef.current.style.WebkitBackdropFilter = 'none';
        }
      }

      // --- High-Speed Radial Streak Wind-Lines Overlay ---
      if (speedLinesCanvasRef.current) {
        const canvas = speedLinesCanvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Resize canvas overlay to window bounds without layout thrashing
          const targetW = window.innerWidth;
          const targetH = window.innerHeight;
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }

          const w = canvas.width;
          const h = canvas.height;
          ctx.clearRect(0, 0, w, h);

          // Render speed streaks only above 35% maximum vehicle velocity
          if (speedRatio >= 0.35) {
            const intensity = (speedRatio - 0.35) / 0.85; // 0 to 1+
            const maxLines = isMobileDevice ? 10 : 38;
            const lineCount = Math.floor(intensity * maxLines);
            const centerX = w / 2;
            const centerY = h * 0.45; // Match vanishing horizon point coordinates

            for (let i = 0; i < lineCount; i++) {
              const angle = Math.random() * Math.PI * 2;
              
              // Keep center window region clear to maintain maximum path visibility
              const minStart = Math.min(w, h) * 0.23;
              const maxStart = Math.min(w, h) * 0.47;
              const startDist = minStart + Math.random() * (maxStart - minStart);
              const lineLength = 25 + Math.random() * 150 * intensity;

              const startX = centerX + Math.cos(angle) * startDist;
              const startY = centerY + Math.sin(angle) * startDist;
              const endX = centerX + Math.cos(angle) * (startDist + lineLength);
              const endY = centerY + Math.sin(angle) * (startDist + lineLength);

              const grad = ctx.createLinearGradient(startX, startY, endX, endY);
              const alpha = (0.05 + Math.random() * 0.26) * Math.min(1.0, intensity);
              
              grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
              grad.addColorStop(0.3, `rgba(224, 242, 254, ${alpha * 0.35})`);
              grad.addColorStop(1, `rgba(34, 211, 238, ${alpha})`); // Cyan neon speed lines for futuristic touch

              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.0 + Math.random() * 2.0 * intensity;
              ctx.beginPath();
              ctx.moveTo(startX, startY);
              ctx.lineTo(endX, endY);
              ctx.stroke();
            }
          }
        }
      }
    };

    const handleEngineCrash = () => {
      setGameState('crashed');

      // Trigger the high-tension cinematic explosion sound effect (plays exactly once per event)
      SynthAudio.playCrash();

      // Clear speed lines and blur immediately upon crashing
      if (motionBlurOverlayRef.current) {
        motionBlurOverlayRef.current.style.opacity = '0';
        motionBlurOverlayRef.current.style.backdropFilter = 'blur(0px)';
        motionBlurOverlayRef.current.style.WebkitBackdropFilter = 'blur(0px)';
      }
      if (speedLinesCanvasRef.current) {
        const canvas = speedLinesCanvasRef.current;
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      
      // Calculate and save high scores
      if (engineRef.current) {
        const finalDistance = Math.floor(engineRef.current.distance);
        const coinsCount = engineRef.current.coinsCollected;
        const totalScore = finalDistance + coinsCount * 100;
        
        // Save Best
        if (totalScore > bestScoreRef.current) {
          setBestScore(totalScore);
          localStorage.setItem('racing_best_score', String(totalScore));
        }

        // Add collected coins to player's persistent wallet
        const savedCoinsStr = localStorage.getItem('racing_total_coins') || '0';
        const newTotalCoins = Number(savedCoinsStr) + coinsCount;
        localStorage.setItem('racing_total_coins', String(newTotalCoins));
        setTotalCoins(newTotalCoins);

        // Record last played run's coins
        localStorage.setItem('racing_last_run_coins', String(coinsCount));
        setLastRunCoins(coinsCount);

        // Save History
        const newRecord: HighScore = {
          score: totalScore,
          date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
          carColor: `${CAR_FINISHES[carFinishRef.current].name} (${CAR_COLORS[carColorRef.current].name})`,
          theme: THEMES[themeRef.current].name
        };

        const updatedList = [newRecord, ...highScoresRef.current]
          .sort((a, b) => b.score - a.score)
          .slice(0, 5); // top 5 list

        setHighScores(updatedList);
        localStorage.setItem('racing_high_scores', JSON.stringify(updatedList));
      }
    };

    const handleEngineObstacleHit = () => {
      // Trigger instant red screen flash via fast-DOM manipulation
      if (damageFlashOverlayRef.current) {
        damageFlashOverlayRef.current.style.opacity = '1';
        setTimeout(() => {
          if (damageFlashOverlayRef.current) {
            damageFlashOverlayRef.current.style.opacity = '0';
          }
        }, 180);
      }

      // Trigger high-fidelity shaking of the cockpit/HUD panel
      setHudShaking(true);
      setTimeout(() => {
        setHudShaking(false);
      }, 350);
    };

    const handleEngineCoinCollected = (coinsCount: number) => {
      coinsRef.current = coinsCount;
      if (coinsTextRef.current) {
        coinsTextRef.current.innerText = String(coinsCount);
      }
    };

    const handleOutOfFuel = () => {
      setGameState('outoffuel');
    };

    // Instantiate engine
    const engine = new GameEngine(
      canvasRef.current,
      themeRef.current,
      carColorRef.current,
      carFinishRef.current,
      handleEngineUpdate,
      handleEngineCrash,
      handleEngineObstacleHit,
      handleEngineCoinCollected
    );

    engineRef.current = engine;
    engine.onOutOfFuel = handleOutOfFuel;
    engine.onThemeChanged = (themeId) => {
      setTheme(themeId);
    };
    engine.onDriverShout = (phrase: string) => {
      setShoutMessage(phrase);
      setTimeout(() => {
        setShoutMessage(null);
      }, 3800);
    };

    // React state controls orientation & inputs
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (controlModeRef.current !== 'tilt' || gameStateRef.current !== 'playing') return;

      // In landscape mode, we turn the phone like a steering wheel.
      // Depending on whether the phone is turned 90 degrees left (landscape-primary)
      // or 90 degrees right (landscape-secondary), the tilt axis and its sign will change.
      let steerValue = 0;
      
      // Retrieve screen orientation angle
      let orientationAngle = 90; // Default to landscape-primary as the game is forced to horizontal
      
      if (typeof window !== 'undefined') {
        if (typeof window.orientation !== 'undefined') {
          orientationAngle = Number(window.orientation);
        } else if (window.screen && window.screen.orientation) {
          const type = window.screen.orientation.type;
          if (type === 'landscape-primary') orientationAngle = 90;
          else if (type === 'landscape-secondary') orientationAngle = -90;
          else if (type === 'portrait-primary') orientationAngle = 0;
          else if (type === 'portrait-secondary') orientationAngle = 180;
        }
      }
      
      // If the orientation angle is landscape (90 or -90), use e.beta.
      // If portrait (0 or 180), use e.gamma.
      if (orientationAngle === 90) {
        // Landscape primary: e.beta changes as we tilt the steering wheel left/right
        steerValue = e.beta !== null ? e.beta : 0;
      } else if (orientationAngle === -90 || orientationAngle === 270) {
        // Landscape secondary: steer direction is inverted
        steerValue = e.beta !== null ? -e.beta : 0;
      } else if (orientationAngle === 0) {
        // Fallback to portrait (if device hasn't fully registered orientation change)
        steerValue = e.gamma !== null ? e.gamma : 0;
      } else if (orientationAngle === 180) {
        // Inverted portrait
        steerValue = e.gamma !== null ? -e.gamma : 0;
      } else {
        // Final smart fallback: if horizontal viewport aspect, use e.beta, otherwise e.gamma
        if (window.innerWidth > window.innerHeight) {
          steerValue = e.beta !== null ? e.beta : 0;
        } else {
          steerValue = e.gamma !== null ? e.gamma : 0;
        }
      }

      // Max steering angle sensitivity (usually around 25 to 30 degrees for responsive gameplay)
      const maxSteerAngle = 25;
      steerValue = Math.max(-maxSteerAngle, Math.min(maxSteerAngle, steerValue));

      // Map to [-1, 1] range for the game engine
      engine.steerInput = steerValue / maxSteerAngle;
    };

    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
      engine.destroy();
      engineRef.current = null;
    };
  }, [canvasRef]);

  // Update theme & car color dynamically when selected
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.applyTheme(theme);
    }
  }, [theme]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.applyCarColor(carColor);
    }
  }, [carColor]);

  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.applyCarFinish(carFinish);
    }
  }, [carFinish]);

  // Sync mute state to audio synth
  useEffect(() => {
    const isMutedNow = SynthAudio.getMutedState();
    if (isMutedNow !== audioMuted) {
      SynthAudio.toggleMute();
    }
  }, [audioMuted]);

  // Keyboard controls for Desktop users
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (gameState === 'playing') {
          handlePauseToggle();
        }
        return;
      }

      if (gameState !== 'playing' || !engineRef.current || engineRef.current.isPaused) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        engineRef.current.steerInput = -1.0;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        engineRef.current.steerInput = 1.0;
      }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        engineRef.current.gasPressed = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (!engineRef.current) return;

      if (
        e.key === 'ArrowLeft' ||
        e.key === 'a' ||
        e.key === 'A' ||
        e.key === 'ArrowRight' ||
        e.key === 'd' ||
        e.key === 'D'
      ) {
        engineRef.current.steerInput = 0;
      }

      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        engineRef.current.gasPressed = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, isPaused]);

  const toggleCameraMode = () => {
    const nextMode = cameraMode === 'front' ? 'chase' : 'front';
    setCameraMode(nextMode);
    if (engineRef.current) {
      engineRef.current.cameraView = nextMode;
    }
  };

  const handlePauseToggle = () => {
    if (gameState !== 'playing' || !engineRef.current) return;
    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    engineRef.current.isPaused = nextPaused;
    try {
      if (nextPaused) {
        SynthAudio.stopEngine();
        SynthAudio.stopMusic();
      } else {
        SynthAudio.startEngine();
        SynthAudio.startMusic();
      }
    } catch (e) {
      console.warn('Audio pause error:', e);
    }
  };

  // Trigger orientation permission and start game
  const handleStartGame = async () => {
    // Request motion sensor permissions for iOS 13+ devices
    if (
      controlMode === 'tilt' &&
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof (DeviceOrientationEvent as any).requestPermission === 'function'
    ) {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission !== 'granted') {
          // Fallback to touch dragging if permission denied
          setControlMode('touch');
        }
      } catch (err) {
        console.warn('Orientation permission error:', err);
        setControlMode('touch');
      }
    }

    setGameState('playing');
    setCameraMode('chase');
    setCustomTab('weather');
    setIsPaused(false);

    SynthAudio.resumeOrUnlock();
    if (musicEnabled) {
      const targetUrl = customMusicUrl || DEFAULT_SOUNDTRACK;
      SynthAudio.startMusic(targetUrl);
    }

    if (engineRef.current) {
      engineRef.current.isPaused = false;
      engineRef.current.reset();
      engineRef.current.cameraView = 'chase';
    }
  };

  const handleRestart = async () => {
    setGameState('playing');
    setCameraMode('chase');
    setCustomTab('weather');
    setIsPaused(false);

    SynthAudio.resumeOrUnlock();
    if (musicEnabled) {
      const targetUrl = customMusicUrl || DEFAULT_SOUNDTRACK;
      SynthAudio.startMusic(targetUrl);
    }

    if (engineRef.current) {
      engineRef.current.isPaused = false;
      engineRef.current.reset();
      engineRef.current.cameraView = 'chase';
    }
  };

  const handleGoToMenu = () => {
    setIsPaused(false);
    if (engineRef.current) {
      engineRef.current.isPaused = false;
      engineRef.current.stop();
    }
    setGameState('menu');
  };

  // Drag steering fallback on mobile/desktop (Touch Mode)
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (gameState !== 'playing' || controlMode !== 'touch' || !engineRef.current || engineRef.current.isPaused) return;
    setIsDragging(true);
    let startVal = 0;
    if ('touches' in e) {
      const touchEvent = e as React.TouchEvent;
      const touch = touchEvent.changedTouches[0] || touchEvent.touches[touchEvent.touches.length - 1];
      steeringTouchId.current = touch.identifier;
      startVal = isPortraitMobile ? touch.clientY : touch.clientX;
    } else {
      startVal = isPortraitMobile ? e.clientY : e.clientX;
    }
    touchStartX.current = startVal;
    latestSteer.current = engineRef.current.steerInput;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging || !engineRef.current || controlMode !== 'touch' || engineRef.current.isPaused) return;
    let currentVal = 0;
    if ('touches' in e) {
      const touchEvent = e as React.TouchEvent;
      const touch = (Array.from(touchEvent.touches) as React.Touch[]).find(t => t.identifier === steeringTouchId.current);
      if (!touch) return;
      currentVal = isPortraitMobile ? touch.clientY : touch.clientX;
    } else {
      currentVal = isPortraitMobile ? e.clientY : e.clientX;
    }
    const deltaVal = currentVal - touchStartX.current;
    
    // Scale the drag sensitivity: 140 pixels of slide equals full lock steer
    const scaledSteer = Math.max(-1, Math.min(1, deltaVal / 140));
    engineRef.current.steerInput = scaledSteer;
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if ('changedTouches' in e && steeringTouchId.current !== null) {
      const touchEvent = e as React.TouchEvent;
      const ended = (Array.from(touchEvent.changedTouches) as React.Touch[]).some(t => t.identifier === steeringTouchId.current);
      if (ended) {
        setIsDragging(false);
        steeringTouchId.current = null;
        if (engineRef.current && controlMode === 'touch') {
          engineRef.current.steerInput = 0;
        }
      }
    } else if (!('touches' in e)) {
      setIsDragging(false);
      if (engineRef.current && controlMode === 'touch') {
        engineRef.current.steerInput = 0;
      }
    }
  };

  // Gas pedal triggers
  const setGasActive = (active: boolean) => {
    if (engineRef.current && gameState === 'playing' && !engineRef.current.isPaused) {
      engineRef.current.gasPressed = active;
    }
  };

  const portraitStyles: React.CSSProperties = isPortraitMobile ? {
    width: '100vh',
    height: '100vw',
    transform: 'rotate(-90deg)',
    transformOrigin: 'center',
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: '-50vw',
    marginLeft: '-50vh',
    overflow: 'hidden',
  } : {};

  return (
    <div 
      style={portraitStyles}
      className={`relative w-full h-full select-none overflow-hidden bg-[#04060d] font-sans ${crtFilter ? 'scanlines' : ''}`}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
    >
      {/* 3D WebGL Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        id="c"
        className="absolute inset-0 w-full h-full block cursor-crosshair touch-none"
        onTouchStart={handleTouchStart}
        onMouseDown={handleTouchStart}
      />

      {/* High-Speed Velocity Post-Processing & Motion Blur Overlays */}
      <div
        ref={motionBlurOverlayRef}
        className="absolute inset-0 pointer-events-none z-[2] transition-opacity duration-200"
        style={{
          opacity: 0,
          backdropFilter: 'blur(0px)',
          WebkitBackdropFilter: 'blur(0px)',
          maskImage: 'radial-gradient(circle at 50% 45%, transparent 60%, black 100%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 45%, transparent 60%, black 100%)',
        }}
      />

      <canvas
        ref={speedLinesCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
      />

      {/* Full-Screen Engine Damage Flash Overlay */}
      <div 
        ref={damageFlashOverlayRef}
        className="absolute inset-0 bg-red-600/20 opacity-0 pointer-events-none transition-opacity duration-150 z-[15]"
      />

      {/* --- HUD SCREEN (Active gameplay overlays) --- */}
      {gameState === 'playing' && (
        <div className={`absolute inset-0 pointer-events-none flex flex-col justify-between p-4 md:p-6 select-none z-10 ${hudShaking ? 'animate-shake' : ''}`}>
          
          {/* Driver Shout Speech Bubble Overlay */}
          {shoutMessage && (
            <div className="fixed top-14 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-bounce">
              <div className="bg-white text-slate-950 font-black px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl shadow-[0_0_35px_rgba(220,38,38,0.8)] border-4 border-red-600 flex items-center gap-3 text-xs sm:text-base font-sans">
                <span className="text-2xl sm:text-3xl">🤬</span>
                <div>
                  <span className="block text-[9px] sm:text-[10px] text-red-600 font-mono tracking-widest font-extrabold uppercase">ANGRY DRIVER SHOUTS:</span>
                  <span className="text-slate-900 font-extrabold italic uppercase tracking-tight">"{shoutMessage}"</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Boost active overlay indicator */}
          <div 
            ref={boostIndicatorRef} 
            style={{ opacity: 0, transform: 'translateY(-10px) scale(0.95)', transition: 'opacity 0.25s, transform 0.25s' }}
            className="absolute left-1/2 top-4 -translate-x-1/2 glass-panel rounded-2xl py-2 px-4.5 border border-purple-500/40 bg-[#060814]/90 shadow-[0_0_25px_rgba(168,85,247,0.4)] flex items-center gap-3.5 select-none pointer-events-auto"
          >
            {/* Purple Circular Layer of Boost with Glowing Boost Symbol */}
            <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  stroke="rgba(168, 85, 247, 0.15)"
                  strokeWidth="3.2"
                  fill="transparent"
                />
                <circle
                  ref={boostCircleRef}
                  cx="22"
                  cy="22"
                  r="18"
                  stroke="#c084fc"
                  strokeWidth="3.2"
                  fill="transparent"
                  strokeDasharray="113"
                  strokeDashoffset="0"
                  strokeLinecap="round"
                  className="transition-all duration-75"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.85))' }}
                />
              </svg>
              {/* Glowing Boost Symbol */}
              <Zap className="w-5 h-5 text-purple-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.95)] animate-pulse" />
            </div>

            <div className="flex flex-col text-left">
              <span className="text-[8px] tracking-[0.25em] text-purple-400 font-bold uppercase font-mono">
                BOOST ACTIVE
              </span>
              <span className="text-sm font-black text-white tracking-wide font-mono flex items-center gap-0.5">
                <span ref={boostTimerRef} className="text-purple-300">3.0</span>s REMAINING
              </span>
            </div>
          </div>

          {/* Top HUD Telemetry Panel */}
          <div className="flex justify-between items-start w-full gap-4">
            
            {/* Left Group: Distance, Coins & Engine Health */}
            <div className="flex gap-1.5 md:gap-2 items-start">
              {/* Distance / Score Tracker */}
              <div className="pointer-events-auto glass-panel rounded-xl p-1.5 md:p-2 flex flex-col gap-0 min-w-[90px] md:min-w-[110px] border-l-2 border-l-cyan-500 shadow-md transition-all duration-300">
                <span className="text-[8px] tracking-widest text-cyan-400 font-bold uppercase font-mono">
                  DISTANCE
                </span>
                <div className="flex items-baseline gap-0.5 mt-0.5">
                  <span ref={distanceTextRef} className="text-sm md:text-base font-black font-mono text-white text-glow-cyan tracking-tight">0 m</span>
                </div>
                <span className="text-[8px] text-slate-400 flex items-center gap-0.5 mt-1 font-mono border-t border-slate-800/60 pt-1">
                  <Award className="w-3 h-3 text-pink-400" />
                  BEST: {bestScore}
                </span>
              </div>

              {/* Coins Counter */}
              <div className="pointer-events-auto glass-panel rounded-xl p-1.5 md:p-2 flex flex-col gap-0 min-w-[80px] md:min-w-[95px] border-l-2 border-l-yellow-500 shadow-md transition-all duration-300">
                <span className="text-[8px] tracking-widest text-yellow-400 font-bold uppercase font-mono flex items-center gap-1">
                  <Coins className="w-3 h-3 text-yellow-400 animate-pulse" />
                  COINS
                </span>
                <div className="flex items-baseline gap-0.5 mt-0.5">
                  <span ref={coinsTextRef} className="text-sm md:text-base font-black font-mono text-white text-glow-yellow tracking-tight">0</span>
                </div>
                <span className="text-[8px] text-slate-400 flex items-center gap-0.5 mt-1 font-mono border-t border-slate-800/60 pt-1">
                  +100 PTS
                </span>
              </div>

              {/* Engine Health Tracker Panel */}
              <div className="pointer-events-auto glass-panel rounded-xl p-1.5 md:p-2 flex flex-col gap-0 min-w-[95px] md:min-w-[115px] border-l-2 border-l-emerald-500 shadow-md transition-all duration-300">
                <span className="text-[8px] tracking-widest text-emerald-400 font-bold uppercase font-mono flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-400 animate-pulse" />
                  ENGINE CORE
                </span>
                <div className="flex items-baseline gap-0.5 mt-0.5">
                  <span ref={engineHealthTextRef} className="text-sm md:text-base font-black font-mono text-white text-glow-green tracking-tight">100%</span>
                </div>
                {/* Visual health progress bar */}
                <div className="w-full h-1 rounded-full bg-slate-950 mt-1 overflow-hidden">
                  <div 
                    ref={engineHealthBarRef} 
                    className="h-full rounded-full transition-all duration-200"
                    style={{ width: '100%', backgroundColor: '#10b981' }}
                  />
                </div>
              </div>

              {/* Fuel Level Tracker Panel */}
              <div className="pointer-events-auto glass-panel rounded-xl p-1.5 md:p-2 flex flex-col gap-0 min-w-[105px] md:min-w-[125px] border-l-2 border-l-blue-600 shadow-md transition-all duration-300">
                <span className="text-[8px] tracking-widest text-blue-400 font-bold uppercase font-mono flex items-center gap-1.5">
                  <div className="relative flex items-center justify-center w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-900 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.65),inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_4px_rgba(0,0,0,0.7)] border border-blue-400/30 shrink-0">
                    <Fuel className="w-3.5 h-3.5 text-white filter drop-shadow-[0_1.5px_1.5px_rgba(0,0,0,0.85)]" />
                  </div>
                  CAR FUEL
                </span>
                <div className="flex items-baseline gap-0.5 mt-0.5">
                  <span ref={fuelTextRef} className="text-sm md:text-base font-black font-mono text-white text-glow-blue tracking-tight">100%</span>
                </div>
                {/* Visual fuel progress bar */}
                <div className="w-full h-1 rounded-full bg-slate-950 mt-1 overflow-hidden">
                  <div 
                    ref={fuelBarRef} 
                    className="h-full rounded-full transition-all duration-200"
                    style={{ width: '100%', backgroundColor: '#1e3a8a' }}
                  />
                </div>
              </div>
            </div>

            {/* Right Group: Camera & Fullscreen Toggle Row */}
            <div className="pointer-events-auto flex flex-row items-center gap-2 text-right">
              {/* Fullscreen Toggle Button */}
              <button
                onClick={toggleFullscreen}
                className="glass-panel rounded-xl py-2 px-3 md:py-2.5 md:px-3.5 flex items-center gap-2 border-r-4 border-r-cyan-500 shadow-xl hover:border-r-cyan-400 active:scale-95 transition-all duration-200 cursor-pointer text-white"
              >
                <Smartphone className="w-4 h-4 text-cyan-400 animate-pulse" />
                <div className="flex flex-col text-right">
                  <span className="text-[7px] tracking-wider text-slate-400 font-bold uppercase font-mono">SCREEN</span>
                  <span className="text-[10px] font-black text-white uppercase font-mono tracking-wider">{isFullscreen ? 'WINDOWED' : 'FULLSCREEN'}</span>
                </div>
              </button>

              {/* Dynamic Camera Toggle Button */}
              <button
                onClick={toggleCameraMode}
                className="glass-panel rounded-xl py-2 px-3 md:py-2.5 md:px-3.5 flex items-center gap-2 border-r-4 border-r-pink-500 shadow-xl hover:border-r-pink-400 active:scale-95 transition-all duration-200 cursor-pointer text-white"
              >
                <Camera className="w-4 h-4 text-pink-500 animate-pulse" />
                <div className="flex flex-col text-right">
                  <span className="text-[7px] tracking-wider text-slate-400 font-bold uppercase font-mono">CAM MODE</span>
                  <span className="text-[10px] font-black text-white uppercase font-mono tracking-wider">{cameraMode === 'front' ? 'FRONT ROAD' : 'CHASE'}</span>
                </div>
              </button>

              {/* Pause Game Button */}
              <button
                onClick={handlePauseToggle}
                className="glass-panel rounded-xl py-2 px-3 md:py-2.5 md:px-3.5 flex items-center gap-2 border-r-4 border-r-amber-500 shadow-xl hover:border-r-amber-400 active:scale-95 transition-all duration-200 cursor-pointer text-white"
              >
                {isPaused ? (
                  <Play className="w-4 h-4 text-amber-400 animate-pulse" />
                ) : (
                  <Pause className="w-4 h-4 text-amber-500 animate-pulse" />
                )}
                <div className="flex flex-col text-right">
                  <span className="text-[7px] tracking-wider text-slate-400 font-bold uppercase font-mono">GAME</span>
                  <span className="text-[10px] font-black text-white uppercase font-mono tracking-wider">{isPaused ? 'RESUME' : 'PAUSE'}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Fallback Screen Steer Assist Notice for Touch users */}
          {controlMode === 'touch' && (
            <div className="text-center self-center bg-slate-950/90 border border-cyan-500/30 rounded-full py-1.5 px-4 backdrop-blur-md text-[11px] text-slate-200 font-bold tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.25)] animate-pulse uppercase font-mono pointer-events-auto">
              <Compass className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              <span>Drag screen Left/Right to Steer Car</span>
            </div>
          )}

          {/* Critical Engine Warning HUD Panel (Positioned on the side of the screen) */}
          <div 
            ref={criticalWarningRef}
            style={{ opacity: 0, pointerEvents: 'none', transition: 'opacity 0.25s' }}
            className="absolute left-3 md:left-4 top-[32%] -translate-y-1/2 flex flex-col items-start gap-1 text-left bg-slate-950/95 border-l-4 border-l-red-500 border border-red-500/20 rounded-xl px-3.5 py-2 flex-col justify-start shadow-[0_0_20px_rgba(239,68,68,0.35)] uppercase font-mono z-25 pointer-events-auto max-w-[180px]"
          >
            <div className="flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 animate-bounce text-red-500 shrink-0" />
              <span className="text-[8px] tracking-wider font-bold text-red-400">CRITICAL WARNING</span>
            </div>
            <span className="text-[9px] font-black tracking-normal text-white leading-tight">ENGINE CORE AT CRITICAL TEMPERATURE</span>
          </div>



          {/* Bottom Row: Speedometer Panel + Giant Gas Pedal */}
          <div className="flex justify-between items-end w-full mt-auto gap-4">
            
            {/* Futuristic Speedometer panel (Compact / Small-sized layout) */}
            <div className="pointer-events-auto glass-panel rounded-xl p-3 flex flex-col gap-0.5 w-36 md:w-44 shadow-xl border-b-4 border-b-cyan-500">
              <div className="flex items-baseline gap-1">
                <span ref={speedTextRef} className="text-4xl md:text-5xl font-black italic tracking-tight text-white font-sans text-glow-cyan">0</span>
                <span className="text-[10px] font-black text-cyan-400 tracking-widest font-mono">KM/H</span>
              </div>
              
              {/* Telemetry metadata footer */}
              <span className="text-[7px] text-slate-500 font-black tracking-widest uppercase mt-0.5 flex items-center gap-1 font-mono">
                <Zap className="w-1.5 h-1.5 text-cyan-400 animate-pulse" />
                CYBERNETIC AUDIO ACTIVE
              </span>

              {/* Tachometer RPM Progress Bar */}
              <div className="flex flex-col gap-0.5 mt-1.5">
                <div className="flex justify-between items-center text-[7px] font-mono text-slate-400">
                  <span>RPM x1000</span>
                  <span className="text-pink-400 font-bold">MAX 9.5k</span>
                </div>
                <div className="w-full h-1.5 rounded-sm bg-slate-950 border border-slate-800/80 overflow-hidden">
                  <div 
                    ref={speedBarRef} 
                    className="h-full w-0 bg-gradient-to-r from-cyan-400 via-sky-300 to-pink-500 transition-all duration-75"
                  />
                </div>
              </div>
            </div>

            {/* Interactive HUD settings & Accelerator Pedal */}
            <div className="flex items-center gap-3.5 pointer-events-auto">
              {/* Sound volume controller panel */}
              <button 
                onClick={() => setAudioMuted(prev => !prev)}
                className="p-3.5 rounded-xl glass-panel text-slate-300 active:scale-90 transition-all shadow-md cursor-pointer border border-cyan-500/20"
              >
                {audioMuted ? <VolumeX className="w-5 h-5 text-pink-500 drop-shadow-[0_0_4px_rgba(236,72,153,0.5)]" /> : <Volume2 className="w-5 h-5 text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.5)]" />}
              </button>

              {/* Hold-to-Accelerate Neon Gas Pedal */}
              <button
                onTouchStart={(e) => { e.preventDefault(); setGasActive(true); }}
                onTouchEnd={(e) => { e.preventDefault(); setGasActive(false); }}
                onMouseDown={() => setGasActive(true)}
                onMouseUp={() => setGasActive(false)}
                onMouseLeave={() => setGasActive(false)}
                className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-cyan-950 via-cyan-900 to-cyan-500 border-4 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] active:shadow-[0_0_35px_rgba(6,182,212,0.6)] active:scale-95 flex flex-col items-center justify-center text-white font-black tracking-[0.2em] text-xs transition-all duration-100 cursor-pointer select-none"
              >
                <Zap className="w-7 h-7 mb-1 text-cyan-300 animate-pulse" />
                ACCELERATE
              </button>
            </div>
          </div>

          {/* Pause overlay inside HUD screen */}
          {isPaused && (
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center z-30 pointer-events-auto">
              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-400/20 rounded-full text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-4 animate-pulse font-mono">
                  ⏸️ SIMULATION PAUSED
                </div>
                <h1 className="text-5xl md:text-6xl font-black tracking-tight text-amber-500 uppercase text-glow-yellow italic font-sans">
                  PAUSED
                </h1>
                <p className="text-slate-400 text-[11px] md:text-xs tracking-[0.25em] uppercase mt-3 font-mono">
                  CAR THRUST SUSPENDED &bull; PHYSICS SECTOR LOCK ACTIVE
                </p>
              </div>

              {/* Action Box */}
              <div className="glass-panel rounded-2xl p-6 max-w-sm w-full mb-6 flex flex-col gap-3 shadow-2xl border border-amber-500/20 bg-slate-950/95">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.25em] font-mono border-b border-amber-950/60 pb-2 mb-1">
                  TACTICAL COMPASS
                </span>
                
                {/* Resume Button */}
                <button
                  onClick={handlePauseToggle}
                  className="w-full bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 active:scale-98 transition-all text-white py-3 px-5 rounded-xl text-xs font-black tracking-[0.2em] shadow-[0_0_15px_rgba(245,158,11,0.3)] flex items-center justify-center gap-2 cursor-pointer uppercase font-mono"
                >
                  <Play className="w-4 h-4" />
                  RESUME SIMULATION
                </button>

                {/* Retry Button */}
                <button
                  onClick={handleRestart}
                  className="w-full bg-slate-900 hover:bg-slate-800 border border-amber-500/30 text-white py-3 px-5 rounded-xl text-xs font-black tracking-[0.2em] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase font-mono"
                >
                  <RotateCcw className="w-4 h-4 text-amber-500" />
                  RESTART RUN
                </button>

                {/* Settings & Music Button */}
                <button
                  onClick={() => setShowSettings(true)}
                  className="w-full bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 py-3 px-5 rounded-xl text-xs font-black tracking-[0.15em] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer uppercase font-mono"
                >
                  <Settings className="w-4 h-4 text-cyan-400" />
                  SETTINGS & AUDIO
                </button>

                {/* Terminal Menu Button */}
                <button
                  onClick={handleGoToMenu}
                  className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 py-3 px-5 rounded-xl text-xs font-bold tracking-[0.15em] active:scale-98 transition-all cursor-pointer uppercase font-mono"
                >
                  TERMINAL MENU
                </button>
              </div>
            </div>
          )}


          
        </div>
      )}

      {/* --- MENU SCREEN --- */}
      {gameState === 'menu' && (
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/15 via-transparent to-black/25 flex flex-col justify-between p-1.5 sm:p-3 md:p-4 select-none z-20 overflow-y-auto md:overflow-hidden landscape:overflow-hidden">
          
          {/* HEADER BAR (Extremely Compact) */}
          <div className="w-full flex flex-row justify-between items-center z-30 border-b border-slate-900 pb-1 sm:pb-2">
            {/* Left Brand */}
            <div className="flex items-center gap-2">
              <img 
                src={coastalSunsetCarImg} 
                alt="Velocity Supercar" 
                className="w-7 h-7 sm:w-9 sm:h-9 object-cover rounded-lg border border-red-500/40 shadow-sm"
                referrerPolicy="no-referrer"
              />
              <h1 className="text-base sm:text-xl font-black tracking-tight text-white uppercase leading-none font-sans">
                VELOCITY <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-blue-700 italic font-extrabold text-glow-red">ROAD SURVIVAL</span>
              </h1>
            </div>

            {/* Fullscreen & Stats Center-Right Row */}
            <div className="flex flex-row items-center gap-1.5 sm:gap-2 font-mono">
              {/* Music Toggle Badge */}
              <button
                onClick={() => setMusicEnabled(prev => !prev)}
                className={`flex items-center gap-1 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-[8px] sm:text-[9px] border transition-all cursor-pointer ${
                  musicEnabled 
                    ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.3)]' 
                    : 'bg-slate-950/75 border-slate-800 text-slate-500 hover:text-slate-300'
                }`}
                title={musicEnabled ? "Music Playing (Click to Stop)" : "Music Off (Click to Play)"}
              >
                <Music className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${musicEnabled ? 'text-emerald-400 animate-pulse' : 'text-slate-500'}`} />
                <span className="hidden xs:inline">MUSIC:</span>
                <strong className={musicEnabled ? 'text-emerald-300' : 'text-slate-500'}>
                  {musicEnabled ? 'ON' : 'OFF'}
                </strong>
              </button>

              {/* Settings Modal Toggle Button */}
              <button
                onClick={() => setShowSettings(true)}
                className="flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-gradient-to-r from-cyan-950/90 to-blue-950/90 hover:from-cyan-900 hover:to-blue-900 border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 rounded-lg text-[8px] sm:text-[9px] font-bold shadow-[0_0_10px_rgba(6,182,212,0.2)] active:scale-95 transition-all cursor-pointer"
                title="Settings & Audio Configuration"
              >
                <Settings className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-cyan-400 animate-spin-slow" />
                <span>SETTINGS</span>
              </button>

              {/* Wallet */}
              <div className="flex items-center gap-1 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-slate-950/75 border border-blue-500/20 rounded-lg text-[8px] sm:text-[9px] text-blue-300">
                <Coins className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400" />
                <span>COINS: <strong className="text-yellow-400 font-extrabold">{totalCoins}</strong></span>
              </div>
              {/* Record Best */}
              <div className="flex items-center gap-1 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-slate-950/75 border border-slate-800 rounded-lg text-[8px] sm:text-[9px] text-red-400">
                <Award className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-500" />
                <span>BEST: <strong className="text-white font-extrabold">{bestScore}</strong></span>
              </div>
            </div>
          </div>

          {/* SINGLE-SCREEN STREAMLINED HOMEPAGE INTERFACE */}
          <div className="flex-1 flex flex-col md:flex-row landscape:flex-row items-stretch gap-2.5 md:gap-4 w-full my-1.5 sm:my-2 min-h-0 overflow-hidden">
            
            {/* LEFT COLUMN: VEHICLE & ENVIRONMENT CUSTOMIZATION (VERTICAL ACCORDIONS) */}
            <div className="w-full md:w-1/2 landscape:w-1/2 flex flex-col bg-slate-950/60 backdrop-blur-xs border border-blue-900/30 rounded-xl p-2 sm:p-3 shadow-lg min-h-0 relative justify-start gap-2 overflow-y-auto scrollbar-thin">
              {gameState === 'playing' && (
                <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs rounded-xl flex flex-col items-center justify-center p-2 text-center z-10 border border-red-500/20">
                  <Lock className="w-4 h-4 sm:w-6 sm:h-6 text-red-500 mb-1 animate-pulse" />
                  <span className="text-[8px] sm:text-[9px] font-black tracking-[0.12em] text-white uppercase font-mono">
                    Cabinet Locked
                  </span>
                  <span className="text-[6px] sm:text-[7px] text-slate-400 mt-0.5 uppercase font-mono tracking-wide leading-relaxed">
                    Active Run In Progress
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center border-b border-slate-900 pb-1 mb-0.5">
                <span className="text-[8px] sm:text-[9.5px] font-black text-red-500 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-red-500 animate-pulse" />
                  VEHICLE DESIGN LAB
                </span>
                <span className="text-[7px] sm:text-[7.5px] text-slate-500 font-mono uppercase">
                  CLICK HEADER TO EXPAND
                </span>
              </div>

              {/* Stacked Vertical Accordions */}
              <div className="flex flex-col gap-1.5">
                
                {/* Accordion 1: Climate Change */}
                <div className="border border-slate-900/80 bg-slate-950/70 rounded-lg overflow-hidden flex flex-col shrink-0">
                  <button
                    onClick={() => setCustomTab(prev => prev === 'weather' ? null : 'weather')}
                    className={`w-full py-1.5 px-2.5 text-[8.5px] sm:text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      customTab === 'weather'
                        ? 'bg-red-600/20 text-white border-b border-red-500/30'
                        : 'bg-slate-900/40 text-slate-300 hover:bg-slate-900/70 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-mono">
                      <CloudSun className="w-3.5 h-3.5 text-red-500" />
                      CLIMATE CHANGE
                    </span>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[7px] sm:text-[7.5px] font-bold opacity-90 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-red-400">
                        {THEMES[theme]?.name.toUpperCase() || 'DEFAULT'}
                      </span>
                      {customTab === 'weather' ? (
                        <ChevronDown className="w-3 h-3 text-red-400" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      )}
                    </div>
                  </button>
                  {customTab === 'weather' && (
                    <div className="p-2 bg-slate-950/40 border-t border-slate-900">
                      <div className="grid grid-cols-4 sm:grid-cols-5 gap-1">
                        {(Object.keys(THEMES) as ThemeId[]).map((themeId) => {
                          const conf = THEMES[themeId];
                          const selected = theme === themeId;
                          const isOwned = purchasedThemes.includes(themeId);
                          const price = THEME_PRICES[themeId];
                          return (
                            <button
                              key={themeId}
                              onClick={() => handlePurchaseTheme(themeId)}
                              title={`${conf.name} ${isOwned ? '(Owned)' : `(Unlock: 🪙${price})`}`}
                              className={`py-1 px-1 rounded-lg text-[7.5px] sm:text-[8.5px] font-bold border transition-all duration-200 text-center active:scale-95 flex flex-col items-center justify-center gap-0.5 cursor-pointer relative min-h-[38px] sm:min-h-[44px] ${
                                selected
                                  ? 'bg-red-600/25 border-red-500 text-white shadow-[0_0_8px_rgba(220,38,38,0.4)]'
                                  : isOwned
                                  ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                                  : 'bg-slate-950/80 border-slate-950 text-slate-500 hover:text-slate-400 opacity-80'
                              }`}
                            >
                              <div className="shrink-0 scale-75 sm:scale-90 relative flex items-center justify-center">
                                {themeId === 'day' && <Sun className="w-3.5 h-3.5 text-amber-400" />}
                                {themeId === 'sunset' && <Sunset className="w-3.5 h-3.5 text-orange-400" />}
                                {themeId === 'night' && <Moon className="w-3.5 h-3.5 text-indigo-400" />}
                                {themeId === 'rain' && <CloudRain className="w-3.5 h-3.5 text-sky-400" />}
                                {themeId === 'storm' && <CloudLightning className="w-3.5 h-3.5 text-purple-400" />}
                                {themeId === 'snow' && <Snowflake className="w-3.5 h-3.5 text-cyan-200" />}
                                {themeId === 'forest' && <Trees className="w-3.5 h-3.5 text-emerald-400" />}
                                {themeId === 'jungle' && <Sprout className="w-3.5 h-3.5 text-green-400" />}
                                {themeId === 'sand' && <Wind className="w-3.5 h-3.5 text-amber-500" />}
                                {themeId === 'tunnel' && <Zap className="w-3.5 h-3.5 text-yellow-300" />}
                                {themeId === 'sea' && <Compass className="w-3.5 h-3.5 text-blue-400" />}
                                {themeId === 'cyberpunk' && <Zap className="w-3.5 h-3.5 text-pink-400" />}
                                {themeId === 'autumn' && <Trees className="w-3.5 h-3.5 text-orange-400" />}
                                {themeId === 'aurora' && <Sparkles className="w-3.5 h-3.5 text-teal-300" />}
                                {themeId === 'volcano' && <Zap className="w-3.5 h-3.5 text-red-500" />}
                                {themeId === 'cherry' && <Sparkles className="w-3.5 h-3.5 text-pink-300" />}
                                {themeId === 'canyon' && <Wind className="w-3.5 h-3.5 text-amber-600" />}
                                {themeId === 'twilight' && <Moon className="w-3.5 h-3.5 text-purple-400" />}
                                {themeId === 'glacier' && <Snowflake className="w-3.5 h-3.5 text-cyan-300" />}
                                {themeId === 'oasis' && <Sprout className="w-3.5 h-3.5 text-emerald-300" />}
                                {themeId === 'sci_fi' && <Sparkles className="w-3.5 h-3.5 text-indigo-300" />}
                              </div>
                              <span className="truncate max-w-full text-[6px] sm:text-[7px] uppercase tracking-wider font-mono leading-none">{conf.name}</span>
                              {!isOwned && (
                                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 px-1 rounded-[2px] text-[5px] sm:text-[5.5px] font-black border border-slate-950 flex items-center justify-center leading-none shadow z-10">
                                  🪙{price >= 1000 ? `${price / 1000}k` : price}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 2: Paint Shop */}
                <div className="border border-slate-900/80 bg-slate-950/70 rounded-lg overflow-hidden flex flex-col shrink-0">
                  <button
                    onClick={() => setCustomTab(prev => prev === 'color' ? null : 'color')}
                    className={`w-full py-1.5 px-2.5 text-[8.5px] sm:text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      customTab === 'color'
                        ? 'bg-blue-600/20 text-white border-b border-blue-500/30'
                        : 'bg-slate-900/40 text-slate-300 hover:bg-slate-900/70 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-mono">
                      <Palette className="w-3.5 h-3.5 text-blue-500" />
                      PAINT SHOP & COLORS
                    </span>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[7px] sm:text-[7.5px] font-bold opacity-90 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-blue-400">
                        {CAR_COLORS[carColor]?.name.toUpperCase() || 'DEFAULT'}
                      </span>
                      {customTab === 'color' ? (
                        <ChevronDown className="w-3 h-3 text-blue-400" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      )}
                    </div>
                  </button>
                  {customTab === 'color' && (
                    <div className="p-2 bg-slate-950/40 border-t border-slate-900">
                      <div className="grid grid-cols-5 sm:grid-cols-6 gap-1">
                        {(Object.keys(CAR_COLORS) as CarColorId[]).map((colId) => {
                          const conf = CAR_COLORS[colId];
                          const selected = carColor === colId;
                          const isOwned = purchasedColors.includes(colId);
                          const price = COLOR_PRICES[colId];
                          return (
                            <button
                              key={colId}
                              onClick={() => handlePurchaseColor(colId)}
                              title={`${conf.name} ${isOwned ? '(Owned)' : `(Unlock: 🪙${price})`}`}
                              className={`relative flex items-center justify-center h-7 sm:h-8 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer border border-slate-700/50 ${conf.tailwindClass} ${
                                selected 
                                  ? 'ring-2 ring-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] scale-105' 
                                  : 'opacity-85 hover:opacity-100'
                              }`}
                            >
                              {selected ? (
                                <Check className="w-3 h-3 text-slate-950 stroke-[4.5]" />
                              ) : !isOwned ? (
                                <div className="absolute inset-0 bg-black/75 rounded-lg flex flex-col items-center justify-center border border-yellow-500/20">
                                  <Lock className="w-1.5 h-1.5 text-yellow-500" />
                                  <span className="text-[4.5px] sm:text-[5px] text-yellow-400 font-bold leading-none scale-75 mt-0.5">
                                    {price >= 1000 ? `${price / 1000}k` : price}
                                  </span>
                                </div>
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 3: Material Shaders */}
                <div className="border border-slate-900/80 bg-slate-950/70 rounded-lg overflow-hidden flex flex-col shrink-0">
                  <button
                    onClick={() => setCustomTab(prev => prev === 'finish' ? null : 'finish')}
                    className={`w-full py-1.5 px-2.5 text-[8.5px] sm:text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all duration-200 cursor-pointer ${
                      customTab === 'finish'
                        ? 'bg-purple-600/20 text-white border-b border-purple-500/30'
                        : 'bg-slate-900/40 text-slate-300 hover:bg-slate-900/70 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                      MATERIAL SHADERS
                    </span>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-[7px] sm:text-[7.5px] font-bold opacity-90 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-purple-400">
                        {CAR_FINISHES[carFinish]?.name.toUpperCase() || 'DEFAULT'}
                      </span>
                      {customTab === 'finish' ? (
                        <ChevronDown className="w-3 h-3 text-purple-400" />
                      ) : (
                        <ChevronRight className="w-3 h-3 text-slate-500" />
                      )}
                    </div>
                  </button>
                  {customTab === 'finish' && (
                    <div className="p-2 bg-slate-950/40 border-t border-slate-900">
                      <div className="grid grid-cols-4 gap-1">
                        {(Object.keys(CAR_FINISHES) as CarFinishId[]).map((finId) => {
                          const conf = CAR_FINISHES[finId];
                          const selected = carFinish === finId;
                          const isOwned = purchasedFinishes.includes(finId);
                          const price = FINISH_PRICES[finId];
                          const shortName = finId.toUpperCase();
                          return (
                            <button
                              key={finId}
                              onClick={() => handlePurchaseFinish(finId)}
                              title={`${conf.name} ${isOwned ? '(Owned)' : `(Unlock: 🪙${price})`}`}
                              className={`text-[7.5px] sm:text-[8.5px] py-1.5 sm:py-2 px-1 rounded-lg uppercase tracking-wider font-bold border transition-all duration-150 cursor-pointer text-center relative font-mono leading-none ${
                                selected
                                  ? 'bg-purple-600/20 text-purple-400 border-purple-500/60 shadow-[0_0_8px_rgba(168,85,247,0.3)]'
                                  : 'bg-slate-900/50 text-slate-400 border-slate-800/60 hover:text-slate-200 hover:border-slate-700'
                              }`}
                            >
                              {shortName}
                              {!isOwned && (
                                <span className="absolute -top-1 -right-0.5 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 px-1 rounded-[2px] text-[5px] sm:text-[5.5px] font-black border border-slate-950 flex items-center justify-center leading-none">
                                  🪙{price >= 1000 ? `${price / 1000}k` : price}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* RIGHT COLUMN: DIRECT ACTION & STEER CONTROLS (CLEAN SINGLE SCREEN) */}
            <div className="w-full md:w-1/2 landscape:w-1/2 flex flex-col justify-center items-center gap-3 bg-slate-950/50 backdrop-blur-xs border border-blue-900/20 rounded-xl p-3 sm:p-4 shadow-lg min-h-0">
              
              {/* PROMINENT COMMENCE RUN ACTION BUTTON */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleStartGame();
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                }}
                className="w-full max-w-sm bg-gradient-to-r from-red-600 via-red-500 to-blue-700 hover:brightness-110 text-white py-3 sm:py-4 px-5 sm:px-6 rounded-xl text-xs sm:text-sm font-black tracking-[0.2em] shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)] active:scale-97 transition-all flex items-center justify-center gap-2 sm:gap-3 cursor-pointer uppercase font-mono border border-white/10 animate-pulse-slow shrink-0"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-white animate-pulse" />
                COMMENCE RUN
              </button>

              {/* STEER CONTROL SELECTOR */}
              <div className="w-full max-w-sm bg-slate-900/40 border border-slate-900/80 rounded-xl p-2.5 sm:p-3 flex flex-col gap-1.5 font-mono">
                <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 tracking-wider uppercase flex items-center justify-between">
                  <span className="flex items-center gap-1 text-blue-400">
                    <Smartphone className="w-3 h-3 text-blue-400" />
                    STEER METHOD
                  </span>
                  <span className="text-[7px] text-slate-500 font-normal">
                    {controlMode === 'tilt' ? 'GYROSCOPE' : 'TOUCH / KEYS'}
                  </span>
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      try { SynthAudio.playCoinCollect(); } catch (e) {}
                      setControlMode('tilt');
                    }}
                    className={`py-1.5 px-2.5 rounded-lg border text-[8px] sm:text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                      controlMode === 'tilt'
                        ? 'bg-red-600/20 border-red-500 text-white shadow-[0_0_8px_rgba(220,38,38,0.3)]'
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Smartphone className="w-3 h-3 text-red-500" />
                    GYRO (TILT)
                  </button>
                  <button
                    onClick={() => {
                      try { SynthAudio.playCoinCollect(); } catch (e) {}
                      setControlMode('touch');
                    }}
                    className={`py-1.5 px-2.5 rounded-lg border text-[8px] sm:text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                      controlMode === 'touch'
                        ? 'bg-blue-600/20 border-blue-500 text-white shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                        : 'bg-slate-950 border-slate-900 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Keyboard className="w-3 h-3 text-blue-400" />
                    TOUCH / KEYS
                  </button>
                </div>
              </div>

              {/* STARTER BONUS / PREVIOUS RUN STATS */}
              <div className="min-h-[18px] flex items-center justify-center">
                {!bonusClaimed ? (
                  <button
                    onClick={handleClaimBonus}
                    className="px-3 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 font-black text-[7.5px] sm:text-[8px] uppercase tracking-wider rounded-full shadow-[0_0_8px_rgba(234,179,8,0.3)] animate-bounce hover:scale-103 transition-all cursor-pointer leading-none"
                  >
                    CLAIM STARTER BONUS (+100 🪙)
                  </button>
                ) : lastRunCoins > 0 ? (
                  <span className="text-[7.5px] font-mono text-green-400 bg-green-500/10 border border-green-500/25 px-2 py-0.5 rounded-md">
                    +{lastRunCoins} COINS ADDED FROM LAST ATTEMPT
                  </span>
                ) : null}
              </div>

              {/* SHOP ERRORS */}
              {shopError && (
                <div className="text-[7.5px] sm:text-[8px] text-rose-400 font-bold font-mono bg-rose-500/10 border border-rose-500/20 py-1 px-3 rounded-lg text-center animate-pulse">
                  ⚠️ {shopError}
                </div>
              )}
            </div>

          </div>

          {/* BOTTOM TELEMETRY FOOTER (Super Compact) */}
          <div className="w-full flex justify-between items-center text-[7px] sm:text-[7.5px] font-mono text-slate-500 z-10 border-t border-slate-900 pt-1 sm:pt-1.5 px-1">
              <span>TERMINAL CONSOLE ACTIVE &bull; STABLE ENGINE</span>
              
              <button 
                onClick={() => setAudioMuted(prev => !prev)}
                className="pointer-events-auto hover:text-red-400 flex items-center gap-1 uppercase transition-colors"
              >
                {audioMuted ? <VolumeX className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-500" /> : <Volume2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-400" />}
                {audioMuted ? 'Muted' : 'Sound On'}
              </button>
              
              <span>WEBGL v2.1</span>
            </div>

        </div>
      )}

      {/* --- OUT OF FUEL SCREEN --- */}
      {gameState === 'outoffuel' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1c3c] via-[#05050c] to-[#010103] flex flex-col items-center justify-center p-3 sm:p-5 text-center select-none z-20 overflow-hidden">
          
          <div className="mb-2 sm:mb-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-500/10 border border-blue-400/20 rounded-full text-blue-400 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-1.5 sm:mb-3 animate-pulse font-mono">
              ⛽ RESERVOIR EMPTY
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-blue-500 uppercase text-glow-blue italic glitch-text">
              NO FUEL
            </h1>
            <p className="text-slate-400 text-[9px] sm:text-xs tracking-[0.2em] uppercase mt-1 font-mono">
              Vehicle came to a stop in the middle of the road
            </p>
          </div>

          {/* Travel Score Stats Summary Card */}
          <div className="glass-panel-blue rounded-xl p-3 sm:p-4 max-w-xs sm:max-w-sm w-full my-2 sm:my-3 flex flex-col gap-1.5 shadow-2xl border border-blue-500/20">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.25em] font-mono border-b border-blue-950/60 pb-1">SIMULATION SCORE</span>
            
            <div className="flex flex-col items-center my-0.5">
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tight font-mono text-glow-blue">
                {engineRef.current ? Math.floor(engineRef.current.distance) + (engineRef.current.coinsCollected * 100) : 0} pts
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-left bg-slate-950/50 p-2 rounded-lg border border-blue-900/25 font-mono text-[10px] sm:text-xs">
              <div className="flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider">DISTANCE:</span>
                <span className="font-bold text-slate-300">{engineRef.current ? Math.floor(engineRef.current.distance) : 0} m</span>
              </div>
              <div className="flex flex-col border-l border-slate-900 pl-2.5">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider">COINS:</span>
                <span className="font-bold text-yellow-400 flex items-center gap-1">
                  <Coins className="w-3 h-3" />
                  {engineRef.current ? engineRef.current.coinsCollected : 0}
                </span>
              </div>
            </div>

            <span className="text-[10px] sm:text-xs text-slate-300 flex items-center justify-center gap-1.5 border-t border-slate-900/60 pt-1.5 font-mono">
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              PERSONAL BEST: {bestScore} pts
            </span>
          </div>

          {/* Action Restart Button Row */}
          <div className="flex flex-row gap-2.5 w-full max-w-xs sm:max-w-sm px-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRestart();
              }}
              onTouchStart={(e) => {
                e.stopPropagation();
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-black tracking-[0.15em] shadow-[0_0_20px_rgba(37,99,235,0.4)] active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-mono"
            >
              <RotateCcw className="w-4 h-4" />
              REBOOT RUN
            </button>
            
            <button
              onClick={handleGoToMenu}
              className="flex-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-bold tracking-[0.1em] active:scale-98 transition-all cursor-pointer uppercase font-mono"
            >
              TERMINAL MENU
            </button>
          </div>

        </div>
      )}

      {/* --- GAME OVER / CRASHED SCREEN --- */}
      {gameState === 'crashed' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#1c0407] via-[#05050c] to-[#010103] flex flex-col items-center justify-center p-3 sm:p-5 text-center select-none z-20 overflow-hidden">
          
          <div className="mb-2 sm:mb-4">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-red-500/10 border border-red-400/20 rounded-full text-red-500 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-1.5 sm:mb-3 animate-pulse font-mono">
              💥 VEHICLE DESTROYED
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-red-500 uppercase text-glow-red italic glitch-text">
              CRASHED
            </h1>
            <p className="text-slate-400 text-[9px] sm:text-xs tracking-[0.2em] uppercase mt-1 font-mono">
              Collision Impact &bull; Vehicle Disabled
            </p>
          </div>

          {/* Travel Score Stats Summary Card */}
          <div className="glass-panel-red rounded-xl p-3 sm:p-4 max-w-xs sm:max-w-sm w-full my-2 sm:my-3 flex flex-col gap-1.5 shadow-2xl border border-red-500/20">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.25em] font-mono border-b border-red-950/60 pb-1">SIMULATION SCORE</span>
            
            <div className="flex flex-col items-center my-0.5">
              <span className="text-3xl sm:text-4xl font-black text-white tracking-tight font-mono text-glow-red">
                {engineRef.current ? Math.floor(engineRef.current.distance) + (engineRef.current.coinsCollected * 100) : 0} pts
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-left bg-slate-950/50 p-2 rounded-lg border border-red-900/25 font-mono text-[10px] sm:text-xs">
              <div className="flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider">DISTANCE:</span>
                <span className="font-bold text-slate-300">{engineRef.current ? Math.floor(engineRef.current.distance) : 0} m</span>
              </div>
              <div className="flex flex-col border-l border-slate-900 pl-2.5">
                <span className="text-[8px] text-slate-500 uppercase tracking-wider">COINS:</span>
                <span className="font-bold text-yellow-400 flex items-center gap-1">
                  <Coins className="w-3 h-3" />
                  {engineRef.current ? engineRef.current.coinsCollected : 0}
                </span>
              </div>
            </div>

            <span className="text-[10px] sm:text-xs text-slate-300 flex items-center justify-center gap-1.5 border-t border-slate-900/60 pt-1.5 font-mono">
              <Award className="w-3.5 h-3.5 text-yellow-400" />
              PERSONAL BEST: {bestScore} pts
            </span>
          </div>

          {/* Action Restart Button Row */}
          <div className="flex flex-row gap-2.5 w-full max-w-xs sm:max-w-sm px-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRestart();
              }}
              onTouchStart={(e) => {
                e.stopPropagation();
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
              }}
              className="flex-1 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-black tracking-[0.15em] shadow-[0_0_20px_rgba(220,38,38,0.4)] active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase font-mono"
            >
              <RotateCcw className="w-4 h-4" />
              REBOOT RUN
            </button>
            
            <button
              onClick={handleGoToMenu}
              className="flex-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-300 py-2.5 sm:py-3 px-3 rounded-xl text-xs sm:text-sm font-bold tracking-[0.1em] active:scale-98 transition-all cursor-pointer uppercase font-mono"
            >
              TERMINAL MENU
            </button>
          </div>

        </div>
      )}

      {/* --- SETTINGS MODAL DIALOG --- */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none">
          <div className="max-w-md w-full bg-slate-950 border border-cyan-500/30 rounded-2xl p-4 sm:p-5 shadow-[0_0_35px_rgba(6,182,212,0.25)] text-white relative flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            
            {/* Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                <h2 className="text-base sm:text-lg font-black tracking-wider uppercase font-sans text-cyan-300">
                  SETTINGS & AUDIO
                </h2>
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* MUSIC SECTION */}
            <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3 sm:p-4 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                    BACKGROUND MUSIC
                  </span>
                </div>
                {/* ON / OFF Switch */}
                <button
                  onClick={() => setMusicEnabled(prev => !prev)}
                  className={`px-3 py-1 rounded-full text-xs font-black font-mono transition-all flex items-center gap-1.5 cursor-pointer border ${
                    musicEnabled
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${musicEnabled ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
                  {musicEnabled ? 'PLAYING ON' : 'OFF'}
                </button>
              </div>

              {/* Custom Music Track Loader & Player */}
              <div className="bg-slate-950/90 border border-purple-500/30 rounded-xl p-3 flex flex-col gap-2.5 font-mono">
                <div className="flex justify-between items-center text-[10px] text-purple-300 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Disc className="w-3.5 h-3.5 text-purple-400 animate-spin-slow" />
                    BACKGROUND MUSIC TRACK
                  </span>
                  <span className="bg-purple-950 border border-purple-500/40 text-purple-300 px-2 py-0.5 rounded text-[9px] font-black">
                    LOOP: ACTIVE 🔁
                  </span>
                </div>

                <label className="flex items-center justify-center gap-2 py-2.5 px-3 bg-purple-950/60 hover:bg-purple-900/60 border border-dashed border-purple-500/60 hover:border-purple-400 rounded-lg cursor-pointer text-xs font-bold text-purple-200 transition-all text-center active:scale-98">
                  <Upload className="w-4 h-4 text-purple-400" />
                  <span>Attach / Replace Audio File (.mp3, .wav, .m4a, .ogg)</span>
                  <input type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
                </label>

                {customMusicName && (
                  <div className="flex items-center justify-between bg-purple-900/30 border border-purple-500/40 rounded-lg px-2.5 py-1.5 text-[11px] text-purple-200">
                    <div className="flex items-center gap-2 truncate pr-2">
                      <Music className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="truncate font-semibold">{customMusicName}</span>
                    </div>
                    {customMusicUrl !== DEFAULT_SOUNDTRACK && (
                      <button
                        onClick={handleRemoveCustomMusic}
                        className="p-1 hover:bg-red-500/20 rounded text-slate-400 hover:text-red-400 transition-all cursor-pointer shrink-0"
                        title="Reset to default theme"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Music Volume Control Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[11px] font-mono text-slate-300">
                  <span className="flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                    Music Volume
                  </span>
                  <span className="font-bold text-emerald-400">{Math.round(musicVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={musicVolume}
                  onChange={(e) => setMusicVolume(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </div>

            {/* SOUND EFFECTS & TOUCH SFX SECTION */}
            <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3 sm:p-4 flex flex-col gap-3 font-mono">
              <div className="flex justify-between items-center text-[10px] text-cyan-400 font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  SOUND EFFECTS & TOUCH SFX
                </span>
              </div>

              {/* UI Touch Sound Toggle */}
              <div className="flex justify-between items-center bg-slate-950/80 border border-slate-800/80 rounded-lg p-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <Volume2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-slate-200">Touch Click Sound</span>
                </div>
                <button
                  onClick={() => setTouchSfxEnabled(prev => !prev)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all border cursor-pointer ${
                    touchSfxEnabled
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  {touchSfxEnabled ? 'TOUCH SFX ON' : 'OFF'}
                </button>
              </div>

              {/* Engine & Crash SFX Toggle */}
              <div className="flex justify-between items-center bg-slate-950/80 border border-slate-800/80 rounded-lg p-2.5">
                <div className="flex items-center gap-2 text-xs">
                  {audioMuted ? <VolumeX className="w-4 h-4 text-pink-500" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
                  <span className="font-bold text-slate-200">Engine & Crash SFX</span>
                </div>
                <button
                  onClick={() => setAudioMuted(SynthAudio.toggleMute())}
                  className={`px-3 py-1 rounded-full text-xs font-black transition-all border cursor-pointer ${
                    audioMuted
                      ? 'bg-slate-950 border-slate-800 text-slate-500'
                      : 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                  }`}
                >
                  {audioMuted ? 'SFX MUTED' : 'SFX ACTIVE'}
                </button>
              </div>
            </div>

            {/* DISPLAY & CAMERA PREFERENCES */}
            <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3 sm:p-4 flex flex-col gap-2.5 font-mono text-xs">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                GAME PREFERENCES:
              </span>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Camera Angle:</span>
                <button
                  onClick={() => {
                    const next = cameraMode === 'chase' ? 'front' : 'chase';
                    setCameraMode(next);
                    if (engineRef.current) engineRef.current.cameraView = next;
                  }}
                  className="px-2.5 py-1 bg-slate-950 border border-cyan-500/30 rounded-lg text-cyan-300 font-bold hover:border-cyan-400 cursor-pointer"
                >
                  {cameraMode === 'chase' ? '🏎️ Chase (TPP)' : '🚘 Front (Cockpit)'}
                </button>
              </div>

              <div className="flex justify-between items-center border-t border-slate-800/80 pt-2">
                <span className="text-slate-300">CRT Scanline Filter:</span>
                <button
                  onClick={() => setCrtFilter(prev => !prev)}
                  className={`px-2.5 py-1 border rounded-lg font-bold cursor-pointer ${
                    crtFilter ? 'bg-cyan-950 border-cyan-500 text-cyan-300' : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  {crtFilter ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Close Button Footer */}
            <button
              onClick={() => setShowSettings(false)}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black py-2.5 rounded-xl uppercase tracking-widest font-mono text-xs cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)] active:scale-98 transition-all"
            >
              SAVE & CLOSE SETTINGS
            </button>

          </div>
        </div>
      )}
    </div>
  );
}


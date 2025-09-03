import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Phase 2: Enhanced Visual Elevation Palette
        'primary': {
          DEFAULT: '#8B7355', // warm brown
          light: '#A68B6B',
          dark: '#6B5A44',
        },
        'secondary': {
          DEFAULT: '#9CAF88', // sage green
          light: '#B3C4A0',
          dark: '#7A8B68',
          accessible: '#5D6E50', // Higher contrast sage for accessibility
        },
        'accent': {
          DEFAULT: '#D4AF37', // vintage gold
          light: '#E4C458',
          dark: '#B59428',
          accessible: '#A67C00', // Higher contrast gold for accessibility
        },
        'depth': {
          DEFAULT: '#2F2F2F', // charcoal
          light: '#4A4A4A',
          dark: '#1A1A1A',
        },
        'texture': {
          DEFAULT: '#F5F1E8', // aged paper
          light: '#FAF8F3',
          dark: '#E8E2D3',
        },
        'highlight': {
          DEFAULT: '#FF6B35', // sunset orange
          light: '#FF8C5C',
          dark: '#E55A28',
          accessible: '#C4441A', // Higher contrast orange for accessibility
        },
        // Legacy colors for compatibility
        'lodge': {
          'mahogany': '#4A1A0F',
          'walnut': '#6B3E2B',
          'cedar': '#8B6F47',
          'pine': '#3C4F33',
          'sage': '#7A8B73',
          'smoke': '#2C2926',
          'ember': '#C65D31',
          'copper': '#A67458',
          'brass': '#B08D57',
          'cream': '#FAF7F2',
          'parchment': '#F5F0E8',
          'stone': '#D4C4B0',
        },
      },
      fontFamily: {
        // Phase 2: Typography Hierarchy
        'headline': ['Playfair Display', 'serif'], // Headlines with letter-spacing
        'body': ['Inter', 'system-ui', 'sans-serif'], // Clean sans-serif
        'accent': ['Dancing Script', 'cursive'], // Hand-lettered style
        'technical': ['JetBrains Mono', 'Courier New', 'monospace'], // Technical/pricing
        // Legacy fonts
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'display': ['Bebas Neue', 'sans-serif'],
        'script': ['Kaushan Script', 'cursive'],
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'scale-in': 'scaleIn 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'parallax': 'parallax 20s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'firelight': 'firelight 3s ease-in-out infinite',
        // Phase 2: New distinctive animations
        'paper-texture': 'paperTexture 15s linear infinite',
        'botanical-grow': 'botanicalGrow 0.8s ease-out',
        'compass-spin': 'compassSpin 20s linear infinite',
        'typewriter': 'typewriter-optimized 2s steps(40, end)',
        'typewriter-optimized': 'typewriter-optimized 2s steps(40, end)',
        'polaroid-tilt': 'polaroidTilt 0.3s ease-in-out',
        'candle-flicker': 'candleFlicker 3s ease-in-out infinite',
        'particle-float': 'particleFloat 8s ease-in-out infinite',
        'blueprint-draw': 'blueprintDraw 2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        parallax: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        firelight: {
          '0%, 100%': { filter: 'brightness(1) saturate(1)' },
          '50%': { filter: 'brightness(1.1) saturate(1.2)' },
        },
        // Phase 2: New distinctive keyframes
        paperTexture: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100px 100px' },
        },
        botanicalGrow: {
          '0%': { strokeDasharray: '0 100' },
          '100%': { strokeDasharray: '100 0' },
        },
        compassSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        typewriter: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
        'typewriter-optimized': {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
        polaroidTilt: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(3deg)' },
        },
        candleFlicker: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.8', filter: 'brightness(0.9)' },
        },
        particleFloat: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)' },
          '100%': { transform: 'translateY(-100px) rotate(360deg)' },
        },
        blueprintDraw: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      backgroundImage: {
        // Phase 2: Enhanced gradients and textures
        'primary-gradient': 'linear-gradient(135deg, #8B7355 0%, #6B5A44 100%)',
        'secondary-gradient': 'linear-gradient(135deg, #9CAF88 0%, #7A8B68 100%)',
        'paper-texture': 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'paper\' width=\'10\' height=\'10\' patternUnits=\'userSpaceOnUse\'%3E%3Ccircle cx=\'2\' cy=\'2\' r=\'0.5\' fill=\'%23000\' opacity=\'0.05\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100\' height=\'100\' fill=\'url(%23paper)\'/%3E%3C/svg%3E")',
        'vintage-gold': 'linear-gradient(135deg, #D4AF37 0%, #B59428 100%)',
        'sunset-glow': 'radial-gradient(circle at center, rgba(255,107,53,0.4) 0%, transparent 70%)',
        // Legacy
        'lodge-gradient': 'linear-gradient(180deg, rgba(74,26,15,0.9) 0%, rgba(60,79,51,0.7) 100%)',
        'firelight-glow': 'radial-gradient(circle at center, rgba(198,93,49,0.4) 0%, transparent 70%)',
        'lake-mist': 'linear-gradient(180deg, rgba(30,58,95,0.3) 0%, rgba(212,228,236,0.5) 100%)',
      },
      boxShadow: {
        'lodge': '0 20px 50px rgba(44,41,38,0.3)',
        'firelight': '0 0 60px rgba(198,93,49,0.5)',
        'inner-glow': 'inset 0 0 30px rgba(198,93,49,0.2)',
      },
      blur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
} satisfies Config;
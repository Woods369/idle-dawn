import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Game-specific colors
        gold: '#FFD700',
        exp: '#ffc800',
        silver: '#C0C0C0',
        bronze: '#CD7F32',
        
        // Background colors
        'bg-primary': '#000000',
        'bg-secondary': '#1a1a1a',
        'bg-tertiary': '#2a2a2a',
        'bg-elevated': '#333333',
        
        // Text colors
        'text-primary': '#ffffff',
        'text-secondary': '#a0a0a0',
        'text-muted': '#666666',
        'text-disabled': '#444444',
        
        // Semantic colors
        accent: {
          DEFAULT: '#4a9eff',
          hover: '#6db0ff',
          light: '#8fc6ff',
        },
        danger: {
          DEFAULT: '#ff4a4a',
          hover: '#ff6b6b',
          light: '#ff8f8f',
        },
        success: {
          DEFAULT: '#4aff88',
          hover: '#6bffa0',
          light: '#8fffb5',
        },
        warning: {
          DEFAULT: '#ffb84a',
          hover: '#ffc86b',
          light: '#ffd88f',
        },

        // Resource colors 
        wood: '#784b27ff',
        stone: '#7a7a7aff',
        
        // Stat colors
        hp: '#ff4a4a',
        stamina: '#4aff88',
        mana: '#4a9eff',
        
        // Rarity colors (for items)
        common: '#ffffff',
        uncommon: '#4aff88',
        rare: '#4a9eff',
        epic: '#b44aff',
        legendary: '#ffb84a',
        
        // Border colors
        border: {
          DEFAULT: '#333333',
          focus: '#4a9eff',
          hover: '#4a4a4a',
        },
      },
      
      // Custom Font Sizes with semantic names
      fontSize: {
        // Utility sizes (keep defaults)
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        
        // Semantic/Game-specific sizes
        body: ['1rem', { lineHeight: '1.5rem' }],
        'body-sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75rem' }],
        
        heading: ['2rem', { lineHeight: '2.5rem' }],
        'heading-xs': ['1.25rem', {lineHeight: '1.5rem'}],
        'heading-sm': ['1.5rem', { lineHeight: '2rem' }],
        'heading-lg': ['2.5rem', { lineHeight: '3rem' }],
        
        title: ['3rem', { lineHeight: '1.2' }],
        subtitle: ['1.25rem', { lineHeight: '1.75rem' }],
        
        caption: ['0.75rem', { lineHeight: '1rem' }],
        label: ['0.875rem', { lineHeight: '1.25rem' }],
        
        // UI component sizes
        button: ['1rem', { lineHeight: '1.5rem' }],
        'button-sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'button-lg': ['1.125rem', { lineHeight: '1.75rem' }],
        
        stat: ['0.875rem', { lineHeight: '1.25rem' }],
        'stat-value': ['1.25rem', { lineHeight: '1.5rem', fontWeight: '700' }],
      },
      
      // Font Families
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        cinz: ['Cinzel Decorative', 'serif'],
        aladin: ['Aladin', 'serif']
      },
      
      // Spacing (extend with semantic names)
      spacing: {
        'section': '3rem',
        'card': '1.5rem',
        'input': '0.75rem',
      },
      
      // Border Radius
      borderRadius: {
        DEFAULT: '0.5rem',
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        card: '0.75rem',
        button: '0.5rem',
      },
      
      // Box Shadows
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        DEFAULT: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
        glow: '0 0 15px rgba(74, 158, 255, 0.5)',
        'glow-success': '0 0 15px rgba(74, 255, 136, 0.5)',
        'glow-danger': '0 0 15px rgba(255, 74, 74, 0.5)',
        'glow-gold': '0 0 15px rgba(255, 215, 0, 0.5)',
      },
      
      // Animation
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      
      // Z-index scale
      zIndex: {
        'dropdown': '1000',
        'modal': '2000',
        'tooltip': '3000',
        'toast': '4000',
      },
    },
  },
  plugins: [],
} satisfies Config;

/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#C19B4B', // Sophisticated golden accent
					foreground: '#ffffff',
					light: '#D4B871',
					dark: '#B08A35',
				},
				secondary: {
					DEFAULT: '#C0C0C0', // Silver for structural elements
					foreground: '#000000',
					light: '#E0E0E0',
					dark: '#A8A8A8',
				},
				accent: {
					DEFAULT: '#D4B871', // Lighter gold for highlights
					foreground: '#000000',
					light: '#E8DBA4',
					dark: '#C19B4B',
				},
				creed: {
					black: '#000000',
					gold: '#C19B4B',
					goldLight: '#D4B871',
					goldDark: '#B08A35',
					goldBright: '#E8DBA4',
					silver: '#C0C0C0',
					silverLight: '#E0E0E0',
					silverDark: '#A8A8A8',
					white: '#ffffff',
					'light-gray': '#1a1a1a',
					gray: '#2a2a2a',
					'dark-gray': '#1f1f1f',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'dim': {
					'0%': { opacity: '0.7', transform: 'scale(1)' },
					'50%': { opacity: '1', transform: 'scale(1.02)' },
					'100%': { opacity: '0.8', transform: 'scale(1)' },
				},
				'glow': {
					'0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
					'50%': { opacity: '1', transform: 'scale(1.05)' },
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(50px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'fade-in-down': {
					'0%': { opacity: '0', transform: 'translateY(-50px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'slide-in-left': {
					'0%': { opacity: '0', transform: 'translateX(-50px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(50px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' },
				},
				'scale-in': {
					'0%': { opacity: '0', transform: 'scale(0.8)' },
					'100%': { opacity: '1', transform: 'scale(1)' },
				},
				'pulse-glow': {
					'0%, 100%': { boxShadow: '0 0 10px rgba(193, 155, 75, 0.3)', borderColor: '#C19B4B' },
					'50%': { boxShadow: '0 0 30px rgba(193, 155, 75, 0.7), 0 0 50px rgba(193, 155, 75, 0.3)', borderColor: '#D4B871' },
				},
				'mouse-glow': {
					'0%': { transform: 'translate(-50%, -50%) scale(0.8)', opacity: '0.3' },
					'100%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '0.7' },
				},
				'breathing': {
					'0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
					'50%': { transform: 'scale(1.05)', opacity: '1' },
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'33%': { transform: 'translateY(-15px) rotate(1deg)' },
					'66%': { transform: 'translateY(-5px) rotate(-1deg)' },
				},
				'rotate': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' },
				},
				'shimmer': {
					'0%': { backgroundPosition: '-200% center' },
					'100%': { backgroundPosition: '200% center' },
				},
				'bounce-in': {
					'0%': { transform: 'scale(0.3)', opacity: '0' },
					'50%': { transform: 'scale(1.05)' },
					'70%': { transform: 'scale(0.9)' },
					'100%': { transform: 'scale(1)', opacity: '1' },
				},
				'slide-up': {
					'0%': { transform: 'translateY(100px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				'stagger-fade': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'counter': {
					'0%': { transform: 'translateY(20px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				'parallax': {
					'0%': { transform: 'translateY(0px)' },
					'100%': { transform: 'translateY(-20px)' },
				},
				'morph': {
					'0%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' },
					'50%': { borderRadius: '30% 60% 70% 40%/50% 60% 30% 60%' },
					'100%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' },
				},
				'gradient-x': {
					'0%, 100%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'dim': 'dim 2.5s ease-in-out infinite',
				'glow': 'glow 3s ease-in-out infinite alternate',
				'fade-in-up': 'fade-in-up 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'fade-in-down': 'fade-in-down 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'slide-in-left': 'slide-in-left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'slide-in-right': 'slide-in-right 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'scale-in': 'scale-in 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
				'mouse-glow': 'mouse-glow 0.4s ease-out',
				'breathing': 'breathing 5s ease-in-out infinite',
				'float': 'float 8s ease-in-out infinite',
				'rotate': 'rotate 20s linear infinite',
				'shimmer': 'shimmer 2s ease-in-out infinite',
				'bounce-in': 'bounce-in 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'slide-up': 'slide-up 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'stagger-fade': 'stagger-fade 0.6s ease-out',
				'counter': 'counter 0.8s ease-out',
				'parallax': 'parallax 0.5s ease-out',
				'morph': 'morph 8s ease-in-out infinite',
				'gradient-x': 'gradient-x 15s ease infinite',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
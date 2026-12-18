// Shared Tailwind (Play CDN) configuration. Load right after the CDN script.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
        },
        ink: {
          50: '#F8F8FA',
          100: '#F1F1F4',
          200: '#E4E4E9',
          300: '#D1D1D8',
          400: '#A1A1AA',
          500: '#71717A',
          600: '#52525B',
          700: '#3F3F46',
          800: '#27272A',
          900: '#18181B',
        },
      },
      borderRadius: {
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(24,24,27,.04), 0 8px 24px -12px rgba(24,24,27,.10)',
        lift: '0 2px 4px rgba(24,24,27,.04), 0 18px 40px -16px rgba(24,24,27,.18)',
        brand: '0 8px 20px -8px rgba(249,115,22,.55)',
      },
    },
  },
};

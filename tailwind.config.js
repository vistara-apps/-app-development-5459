/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 34%, 97%)',
        accent: 'hsl(13, 99%, 50%)',
        primary: 'hsl(214, 85%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        text_primary: 'hsl(210, 10%, 15%)',
        text_secondary: 'hsl(210, 10%, 40%)',
        dark: {
          bg: 'hsl(222, 84%, 5%)',
          surface: 'hsl(222, 84%, 8%)',
          border: 'hsl(217, 32%, 17%)',
          text_primary: 'hsl(210, 40%, 98%)',
          text_secondary: 'hsl(215, 20%, 65%)',
        }
      },
      borderRadius: {
        lg: '16px',
        md: '12px',
        sm: '6px',
      },
      spacing: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(210, 10%, 10%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
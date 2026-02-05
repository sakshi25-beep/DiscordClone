/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        discord_blue: '#5865f2',
        discord_green: '#3ba55c',
        discord_gray: '#313338',
        discord_server: '#1e1f22',
      }
    },
  },
  plugins: [],
  
  fontFamily: {
  whitney: ['Whitney', 'sans-serif'],
  gg: ['gg-sans', 'sans-serif'],
  ginto: ['Ginto', 'sans-serif'],
},
}

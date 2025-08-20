/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // переключение темы через класс
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './plugins/**/*.{js,ts}'
  ],
  theme: { extend: {} },
  plugins: [],
}

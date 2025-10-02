/** @type {import('tailwindcss').Config} */
module.exports = {
darkMode: 'class',
content: ['./index.html', './src/**/*.{ts,tsx}'],
theme: {
extend: {
colors: { brand: { 50: '#f6f9fb', 500: '#4aa3a2' } },
borderRadius: { '2xl': '1.25rem' }
}
},
plugins: []
}
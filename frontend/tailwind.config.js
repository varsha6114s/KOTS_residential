/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            colors: {
                'kots-dark': '#0f172a',    // Slate 900
                'kots-card': '#1e293b',    // Slate 800
                'kots-accent': '#38bdf8',  // Sky 400
                'kots-gold': '#fbbf24',    // Amber 400
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

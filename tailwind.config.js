/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/**/*.{js,ts,jsx,tsx}',
        './app/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2563EB',    // آبی تمیز و مدرن
                secondary: '#F97316',  // نارنجی گرم و جذاب
                accent: '#10B981',  // سبز ملایم و دلپذیر
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

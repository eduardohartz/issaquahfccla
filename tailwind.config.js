/** @type {import('tailwindcss').Config} */

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                charcoal: "#364259",
                pewterBlue: "#8AA9C5",
                nickel: "#737373",
                fcclared: {
                    100: "#EF3E42",
                    200: "#BD2A2A",
                },
                supporting: {
                    shadowBlue: "#41536A",
                    electricBlue: "#566F86",
                },
                pathway: {
                    education: "#B22E79",
                    hospitality: "#78A843",
                    humanServices: "#F6931F",
                    visualArts: "#23A9E1",
                    realWorldSkills: "#ED3E43",
                },
                greyscale: {
                    100: "#EFEFEF",
                    150: "#E6E6E6",
                    200: "#d9d9d9",
                    300: "#b8b8b8",
                },
            },
            fontFamily: {
                avenir: ["Avenir", "sans-serif"],
                montserrat: ["Montserrat", "sans-serif"],
                museoSans: ["MuseoSans", "sans-serif"],
                tabletGothic: ["TabletGothic", "sans-serif"],
            },
        },
    },
}

// BASGIATH ARCHIVES — Shared Tailwind Configuration
// Superset of all page color tokens
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // Primary brand
                "primary":                  "#E9C349",
                "on-primary":               "#0e0e0e",
                "metallic-gold":            "#C5A059",
                "primary-fixed":            "#ffe088",
                "primary-fixed-dim":        "#e9c349",
                "primary-container":        "#524000",
                "on-primary-container":     "#d0ab33",
                "on-primary-fixed":         "#241a00",
                "on-primary-fixed-variant": "#574500",
                "inverse-primary":          "#735c00",
                // Backgrounds & Surfaces
                "background":               "#000000",
                "surface":                  "#0a0a0a",
                "surface-dim":              "#131313",
                "surface-bright":           "#3a3939",
                "surface-variant":          "#201f1f",
                "surface-container-lowest": "#000000",
                "surface-container-low":    "#080808",
                "surface-container":        "#131313",
                "surface-container-high":   "#1a1a1a",
                "surface-container-highest":"#242424",
                "inverse-surface":          "#e5e2e1",
                // On-surfaces
                "on-surface":               "#e5e2e1",
                "on-surface-variant":       "#e3beb8",
                "on-background":            "#e5e2e1",
                "inverse-on-surface":       "#313030",
                // Secondary (Dragon Red)
                "secondary":                "#ffb4a8",
                "on-secondary":             "#690000",
                "secondary-container":      "#920703",
                "on-secondary-container":   "#ff9a8a",
                "secondary-fixed":          "#ffdad4",
                "secondary-fixed-dim":      "#ffb4a8",
                "on-secondary-fixed":       "#410000",
                // Tertiary (Silver/Grey)
                "tertiary":                 "#c8c6c6",
                "on-tertiary":              "#303030",
                "tertiary-container":       "#424242",
                "on-tertiary-container":    "#b0aeae",
                "tertiary-fixed":           "#e4e2e2",
                "tertiary-fixed-dim":       "#c8c6c6",
                "on-tertiary-fixed-variant":"#474747",
                // Outlines
                "outline":                  "#E9C349",
                "outline-gold":             "#C5A059",
                "outline-variant":          "#5a403c",
                // Error / Military Red
                "error":                    "#ffb4ab",
                "on-error":                 "#690005",
                "error-container":          "#93000a",
                "military-red":             "#93000a",
                // Surface tint
                "surface-tint":             "#e9c349",
            },
            borderRadius: {
                DEFAULT: "0.125rem",
                lg:      "0.25rem",
                xl:      "0.5rem",
                full:    "0.75rem",
            },
            fontFamily: {
                headline: ["Newsreader", "serif"],
                body:     ["Noto Serif", "serif"],
                label:    ["Work Sans", "sans-serif"],
            },
        },
    },
};

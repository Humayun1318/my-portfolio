export const content = [
  "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
];

export const theme = {
  extend: {
    fontFamily: {
      inter: [
        'var(--font-inter)',
        "-apple-system",
        "BlinkMacSystemFont",
        '"Segoe UI"',
        '"Roboto"',
        '"Oxygen"',
        '"Ubuntu"',
        '"Cantarell"',
        '"Fira Sans"',
        '"Droid Sans"',
        '"Helvetica Neue"',
        "sans-serif",
      ],
      mono: [
        'var(--font-mono)',
        '"SF Mono"',
        "Monaco",
        '"Cascadia Code"',
        '"Roboto Mono"',
        "Consolas",
        '"Courier New"',
        "monospace",
      ],
    },
    transitionProperty: {
      sheet: "transform, opacity",
      motion: "transform, opacity",
    },
    boxShadow: {
      xs: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      sm: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
      md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      glow: "0 0 20px rgba(139, 92, 246, 0.3)",
      "glow-lg": "0 0 40px rgba(139, 92, 246, 0.4)",
    },
    backdropBlur: {
      xs: "2px",
      sm: "4px",
      md: "12px",
      lg: "16px",
      xl: "24px",
    },
  },
};

export const plugins = [];

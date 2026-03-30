import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#090910",
        card: "#0b0c12",
        "card-alt": "#1E1E1E",
        primary: "#8086D7",
        "primary-bright": "#9A5AF4",
        secondary: "#9A5AF4",
        accent: "#FFC107",
        success: "#34C78B",
        "text-main": "#F5F5F7",
        "text-muted": "#A1A1AA",
        "text-dim": "#52525B",
        border: "rgba(128, 134, 215, 0.15)",
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#A1A1AA",
            "--tw-prose-headings": "#F5F5F7",
            "--tw-prose-links": "#8086D7",
            "--tw-prose-bold": "#F5F5F7",
            "--tw-prose-code": "#9A5AF4",
            "--tw-prose-quotes": "#A1A1AA",
            "--tw-prose-quote-borders": "#8086D7",
            "--tw-prose-counters": "#52525B",
            "--tw-prose-bullets": "#52525B",
            "--tw-prose-hr": "rgba(128, 134, 215, 0.15)",
            "--tw-prose-th-borders": "rgba(128, 134, 215, 0.15)",
            "--tw-prose-td-borders": "rgba(128, 134, 215, 0.15)",
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            code: {
              backgroundColor: "rgba(128, 134, 215, 0.1)",
              padding: "0.2em 0.4em",
              borderRadius: "0.25rem",
              fontWeight: "400",
            },
            pre: {
              backgroundColor: "#0b0c12",
              border: "1px solid rgba(128, 134, 215, 0.15)",
            },
            a: {
              textDecoration: "none",
              "&:hover": {
                textDecoration: "underline",
              },
            },
            img: {
              borderRadius: "0.75rem",
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;

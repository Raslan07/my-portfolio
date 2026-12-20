import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function preloadFonts(): Plugin {
  const targets = [
    "inter-latin-400-normal",
    "inter-latin-600-normal",
    "newsreader-latin-400-italic",
    "jetbrains-mono-latin-500-normal",
  ];

  return {
    name: "preload-woff2-fonts",
    apply: "build",
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const links = Object.keys(ctx.bundle)
        .filter((file) => file.endsWith(".woff2") && targets.some((t) => file.includes(t)))
        .map(
          (file) =>
            `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}" />`,
        )
        .join("\n    ");
      return links ? html.replace("</head>", `    ${links}\n  </head>`) : html;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
});

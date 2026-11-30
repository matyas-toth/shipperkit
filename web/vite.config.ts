import { defineConfig, type Plugin } from "vite";
import solid from "vite-plugin-solid";
import tailwind from "@tailwindcss/vite";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const tablerIconsDir = fileURLToPath(new URL("./node_modules/@tabler/icons-solidjs/dist/source/icons/", import.meta.url)).replace(/\\/g, "/");

function tablerDirectIcons(): Plugin {
  return {
    name: "tabler-direct-icons",
    enforce: "pre",
    transform(code, id) {
      if (!code.includes("@tabler/icons-solidjs") || id.includes("node_modules")) return null;
      const rewritten = code.replace(
        /import\s*\{([^}]+)\}\s*from\s*["']@tabler\/icons-solidjs["'];?/g,
        (_, names: string) => names
          .split(",")
          .map(entry => entry.trim())
          .filter(Boolean)
          .map(entry => {
            const [orig, alias] = entry.split(/\s+as\s+/).map(part => part.trim());
            return `import ${alias || orig} from "${tablerIconsDir}${orig}.js";`;
          })
          .join("\n"),
      );
      return rewritten === code ? null : { code: rewritten, map: null };
    },
  };
}

export default defineConfig({
  plugins: [tablerDirectIcons(), solid(), tailwind(), { name: "preserve-embed-directory", closeBundle() { writeFileSync(new URL("../internal/ui/dist/.gitkeep", import.meta.url), ""); } }],
  build: {
    outDir: "../internal/ui/dist",
    emptyOutDir: true,
    target: "es2022",
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "vendor", test: /[\\/]node_modules[\\/](solid-js|@solidjs|@tanstack)[\\/]/ },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: { "/api": { target: process.env.SHIPPER_DEV_API ?? "http://127.0.0.1:8080", changeOrigin: false } },
  },
});


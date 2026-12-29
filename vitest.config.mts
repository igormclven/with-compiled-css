import { transformAsync } from "@babel/core";
import compiled from "@compiled/babel-plugin";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

function compiledPlugin() {
  return {
    name: "compiled-babel",
    enforce: "pre" as const,
    async transform(source: string, id: string) {
      if (!/\.(ts|tsx)$/.test(id) || id.includes("node_modules")) {
        return null;
      }

      const result = await transformAsync(source, {
        filename: id,
        babelrc: false,
        configFile: false,
        plugins: [[compiled, { importReact: false }]],
        parserOpts: { plugins: ["typescript", "jsx"] },
        sourceMaps: true,
      });

      return result ? { code: result.code ?? source, map: result.map } : null;
    },
  };
}

export default defineConfig({
  plugins: [compiledPlugin()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
    css: true,
  },
});

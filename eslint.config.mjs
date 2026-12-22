import js from "@eslint/js";
import parser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "preview.html", "docs/**"] },
  { files: ["**/*.mjs"], ...js.configs.recommended },
  {
    files: ["src/**/*.{ts,tsx}", "next.config.ts"],
    languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { "@typescript-eslint": tsPlugin },
    rules: { ...tsPlugin.configs.recommended.rules },
  },
];

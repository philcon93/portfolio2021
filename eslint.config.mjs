import { defineConfig, globalIgnores } from "eslint/config";
import { react } from "@philcon93/eslint-config/react";
import { node } from "@philcon93/eslint-config/node";

export default defineConfig([
  ...react,
  ...node,
  globalIgnores(["**/node_modules/**", "**/.next/**", "screenshots/**"]),
]);

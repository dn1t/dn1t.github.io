import solidV2 from "eslint-plugin-solid/configs/v2";
import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "import"],
  jsPlugins: ["eslint-plugin-solid"],
  ignorePatterns: ["**/*.gen.*", "dist"],
  settings: solidV2.settings,
  rules: {
    ...solidV2.rules,
    "typescript/consistent-type-imports": "warn",
    "import/extensions": ["error", "always", { ignorePackages: true }],
  },
});

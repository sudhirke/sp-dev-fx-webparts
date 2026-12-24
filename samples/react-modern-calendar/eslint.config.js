import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import { fixupPluginRules } from "@eslint/compat";

import rushstack from "@rushstack/eslint-plugin";

export default [

  // Base JS rules
  js.configs.recommended,

  // TypeScript
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: { jsx: true }
      }
    },
    plugins: {
      "@typescript-eslint": tseslint
    },
    rules: {
      ...tseslint.configs.recommended.rules
    }
  },

  // React (ESLint 9 requires fixupPluginRules)
  {
    files: ["**/*.tsx", "**/*.jsx"],
    plugins: {
      react: fixupPluginRules(reactPlugin),
      "react-hooks": reactHooks
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      ecmaFeatures: { jsx: true }
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules
    }
  },

  // RushStack SPFx‑equivalent rules
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: {
      rushstack
    },
    rules: {
      "@rushstack/import-requires-chunk-name": "warn",
      "@rushstack/pair-react-dom-render-unmount": "warn"
    }
  },

  // Ignore build output
  {
    ignores: ["dist/**", "lib/**", "temp/**"]
  }
];
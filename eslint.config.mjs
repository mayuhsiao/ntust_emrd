import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Windows 部署包的建置產物（內含打包後的網站）
    "deploy/windows/bundle/**",
    "dist/**",
    // 本機文件與工具（.gitignore 已排除，不進版控）
    "文件/**",
  ]),
]);

export default eslintConfig;

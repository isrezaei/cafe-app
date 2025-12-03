import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// غیرفعال کردن قوانین سخت‌گیرانه با اصلاح یا حذف قوانین
const eslintConfig = defineConfig({
  extends: [...nextVitals, ...nextTs],
  rules: {
    // اینجا می‌توانید قوانین خاصی که می‌خواهید غیرفعال کنید را وارد کنید.
    // به‌طور مثال، برای غیرفعال کردن قوانینی مثل no-console یا no-debugger
    "no-console": "off",
    "no-debugger": "off",
    "react/jsx-no-undef": "off",
    // اضافه کردن قوانین دیگر
  },
  // همچنین می‌توانید قوانین پیش‌فرض ESLint را بازنویسی کنید یا به‌طور کامل غیرفعال کنید
  globals: {
    // می‌توانید متغیرهایی را که می‌خواهید به‌عنوان global تعریف کنید، اضافه کنید
    globalVariable: "readonly",
  },
  // تنظیمات دیگری که می‌تواند در راحت‌تر شدن فرآیند کمک کند
  settings: {
    next: {
      rootDir: ["apps/*", "packages/*"],
    },
  },
  // Override default ignores of eslint-config-next
  ignorePatterns: [".next/**", "out/**", "build/**", "next-env.d.ts"],
});

export default eslintConfig;

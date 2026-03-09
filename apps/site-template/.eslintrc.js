/**
 * ESLint configuration for Site Template App (Next.js)
 */
module.exports = {
  extends: ['../../packages/config/eslint-preset.js', 'next/core-web-vitals'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
};

# @ai-cms-builder/config

Shared configuration package for the AI CMS Builder monorepo.

## Contents

- **tsconfig.json** - Base TypeScript configuration
- **eslint-preset.js** - Shared ESLint rules and configuration

## Usage

### TypeScript

Extend the base tsconfig in your package:

```json
{
  "extends": "@ai-cms-builder/config/tsconfig.json",
  "compilerOptions": {
    // Your custom compiler options
  }
}
```

### ESLint

Extend the shared ESLint preset:

```js
module.exports = {
  extends: ['../config/eslint-preset.js'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
};
```

## Features

### TypeScript Configuration

- Target: ES2020
- Strict mode enabled
- JSX support for React
- Module resolution: bundler
- Skip lib check for faster compilation

### ESLint Configuration

- TypeScript support with @typescript-eslint
- React and React Hooks rules
- Prettier integration (disables conflicting rules)
- Custom rules for code quality

### Prettier

Prettier is configured at the root level with:

- Single quotes
- Semicolons
- 2-space indentation
- 100 character line width
- Trailing commas (ES5)

## Pre-commit Hooks

Husky and lint-staged are configured to:

1. Run ESLint with auto-fix on staged files
2. Run Prettier on staged files
3. Prevent commits if linting fails

## Scripts

Run from the root of the monorepo:

- `pnpm lint` - Lint all packages
- `pnpm format` - Format all files
- `pnpm format:check` - Check formatting without writing

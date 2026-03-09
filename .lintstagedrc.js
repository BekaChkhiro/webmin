/**
 * Lint-staged configuration
 * Runs linters on git staged files
 */
module.exports = {
  // TypeScript and JavaScript files
  '**/*.{ts,tsx,js,jsx}': ['eslint --fix', 'prettier --write'],

  // JSON, Markdown, and other files
  '**/*.{json,md,mdx,css,html,yml,yaml}': ['prettier --write'],
};

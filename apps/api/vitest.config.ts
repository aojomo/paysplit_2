import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the path aliases declared in tsconfig.json, including the ones
  // added by `nest g library`. Requires Vite 8, which ships this option.
  resolve: {
    tsconfigPaths: true,
    // Prisma 7 generates TypeScript sources; route source-level .js imports
    // through Vite to those sources rather than stale ignored JS artifacts.
    alias: [{ find: /^(.*[\\/]generated[\\/]prisma[\\/].*)\.js$/, replacement: '$1.ts' }],
  },
  test: {
    globals: true,
    root: './',
    include: ['**/*.spec.ts'],
  },
});

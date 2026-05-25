import { defineConfig } from "vitest/config";
import process from "process";
import path from 'path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
const rootDirectory = process.cwd();
const config = defineConfig({
  test: {
    passWithNoTests: true,
    coverage: {
      reportsDirectory: path.resolve(rootDirectory, 'coverage'),
      reporter: ['html', 'lcov']
    },
    workspace: [{
      extends: true,
      test: {
        clearMocks: true,
        root: rootDirectory,
        include: ['src/**/*.test.+(ts|tsx)', 'server.src/**/*.test.+(ts)'],
        setupFiles: [path.resolve(rootDirectory, 'vitest.setup.ts')],
        globals: true,
        environment: 'jsdom'
      }
    }, {
      extends: true,
      plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(dirname, '.storybook')
      })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: 'playwright',
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});
export default config;
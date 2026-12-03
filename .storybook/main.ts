import { fileURLToPath } from 'node:url';
import { mergeConfig } from 'vite';
import type { StorybookConfig } from '@storybook/react-native-web-vite';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-onboarding"
  ],
  "framework": "@storybook/react-native-web-vite",
  viteFinal: (config) => mergeConfig(config, {
    resolve: {
      alias: [{ find: /^expo-router$/, replacement: fileURLToPath(new URL('./router.tsx', import.meta.url)) }],
    },
  })
};
export default config;

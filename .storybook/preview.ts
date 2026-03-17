import type { Preview } from '@storybook/react';
import React from 'react';
import { ThemeProvider } from '../src/theme';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
  decorators: [
    (Story) =>
      React.createElement(ThemeProvider, null, React.createElement(Story)),
  ],
};

export default preview;

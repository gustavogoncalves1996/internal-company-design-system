import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { VideoPlayer } from './VideoPlayer';

const meta: Meta<typeof VideoPlayer> = {
  title: 'Molecules/VideoPlayer',
  component: VideoPlayer,
  tags: ['autodocs'],
  argTypes: {
    aspectRatio: { control: 'select', options: ['16/9', '4/3', '1/1'] },
    autoPlay: { control: 'boolean' },
    muted: { control: 'boolean' },
    loop: { control: 'boolean' },
    controls: { control: 'boolean' },
    width: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof VideoPlayer>;

export const Default: Story = {
  args: {
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    width: '100%',
    aspectRatio: '16/9',
    controls: true,
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
};

export const Quadrado: Story = {
  args: {
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    aspectRatio: '1/1',
    width: 300,
  },
};

export const AutoPlay: Story = {
  args: {
    src: 'https://www.w3schools.com/html/mov_bbb.mp4',
    autoPlay: true,
    muted: true,
    loop: true,
    controls: false,
    width: '100%',
  },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
};

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { RangeSlider } from './RangeSlider';

const meta: Meta<typeof RangeSlider> = {
  title: 'Atoms/RangeSlider',
  component: RangeSlider,
  tags: ['autodocs'],
  argTypes: {
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof RangeSlider>;

export const Default: Story = {
  render: function DefaultRange() {
    const [low, setLow] = useState(20);
    const [high, setHigh] = useState(80);
    return (
      <RangeSlider
        min={0}
        max={100}
        valueLow={low}
        valueHigh={high}
        onChange={(l, h) => { setLow(l); setHigh(h); }}
        label="Faixa de valores"
      />
    );
  },
};

export const FaixaDePreco: Story = {
  render: function PriceRange() {
    const [low, setLow] = useState(50);
    const [high, setHigh] = useState(500);
    return (
      <RangeSlider
        min={0}
        max={1000}
        step={10}
        valueLow={low}
        valueHigh={high}
        onChange={(l, h) => { setLow(l); setHigh(h); }}
        formatValue={(v) => `R$ ${v.toFixed(2)}`}
        label="Faixa de preço"
      />
    );
  },
};

export const Desabilitado: Story = {
  render: () => (
    <RangeSlider
      min={0}
      max={100}
      valueLow={30}
      valueHigh={70}
      onChange={() => {}}
      label="Desabilitado"
      disabled
    />
  ),
};

import preview from '../../../.storybook/preview';
import { fn } from 'storybook/test';
import VolumeSlider from './VolumeSlider';

const meta = preview.meta({
  component: VolumeSlider,
  title: 'UI/VolumeSlider',
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
  },
  args: {
    onChange: fn(),
  },
});

export default meta;

export const Low = meta.story({
  args: {
    label: 'Volumen bajo',
    defaultValue: 20,
  },
});

export const High = meta.story({
  args: {
    label: 'Volumen alto',
    defaultValue: 80,
  },
});

export const SinLabel = meta.story({
  args: {
    label: '',
    defaultValue: 50,
  },
});

export const ConTextoPersonalizado = meta.story({
  args: {
    label: 'Brillo de pantalla',
    defaultValue: 50,
  },
});

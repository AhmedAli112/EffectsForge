import type { EffectDefinition, CategoryInfo } from '../types/effects';
import { glassEffects } from './glass';
import { shadowEffects } from './shadows';
import { glowEffects } from './glow';
import { noiseEffects } from './noise';
import { gradientEffects } from './gradients';
import { insetEffects } from './inset';
import { motionEffects } from './motion';
import { blobEffects } from './blobs';
import { strokeEffects } from './stroke';

export const allEffects: EffectDefinition[] = [
  ...glassEffects,
  ...shadowEffects,
  ...glowEffects,
  ...noiseEffects,
  ...gradientEffects,
  ...insetEffects,
  ...motionEffects,
  ...blobEffects,
  ...strokeEffects,
];

export const categories: CategoryInfo[] = [
  {
    id: 'glass',
    name: 'Glass & Depth',
    description: 'Frosted glass, glassmorphism effects',
  },
  {
    id: 'shadows',
    name: 'Shadows & Elevation',
    description: 'Soft shadows, long shadows, elevation',
  },
  {
    id: 'glow',
    name: 'Glows & Neon',
    description: 'Neon outlines, ambient glows, rim lights',
  },
  {
    id: 'noise',
    name: 'Noise & Texture',
    description: 'Vector noise, paper grain textures',
  },
  {
    id: 'gradients',
    name: 'Gradients & Color Systems',
    description: 'Holographic, multi-stop, mesh gradients',
  },
  {
    id: 'inset',
    name: 'Inset & Cutout / Neumorphism',
    description: 'Inset shadows, neumorphic surfaces',
  },
  {
    id: 'motion',
    name: 'Motion & Trails',
    description: 'Motion trails, speed lines',
  },
  {
    id: 'blobs',
    name: 'Blobs & Abstract Shapes',
    description: 'Liquid blobs, organic shapes',
  },
  {
    id: 'stroke',
    name: 'Stroke, Outline & Text FX',
    description: 'Multi-stroke, gradient stroke, 3D extrude',
  },
];

export const getEffectsByCategory = (categoryId: string): EffectDefinition[] => {
  return allEffects.filter((effect) => effect.category === categoryId);
};

export const getEffectById = (id: string): EffectDefinition | undefined => {
  return allEffects.find((effect) => effect.id === id);
};

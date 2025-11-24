import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,

  createRadialGradient,
  wrapSVG,
} from '../utils/svgHelpers';

export const neonOutline: EffectDefinition = {
  id: 'neon_outline',
  name: 'Neon Outline',
  category: 'glow',
  description: 'Neon stroked shape with glow halo',
  params: [
    {
      id: 'glowColor',
      label: 'Glow Color',
      type: 'color',
      defaultValue: '#00ffff',
    },
    {
      id: 'strokeWidth',
      label: 'Stroke Width',
      type: 'number',
      min: 1,
      max: 10,
      step: 0.5,
      defaultValue: 3,
    },
    {
      id: 'innerFillColor',
      label: 'Inner Fill Color',
      type: 'color',
      defaultValue: '#0a0a0a',
    },
    {
      id: 'glowSpread',
      label: 'Glow Spread',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'glowIntensity',
      label: 'Glow Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.8,
    },
    {
      id: 'secondaryGlowColor',
      label: 'Secondary Glow Color',
      type: 'color',
      defaultValue: '#ff00ff',
    },
    {
      id: 'secondaryGlowEnabled',
      label: 'Enable Secondary Glow',
      type: 'boolean',
      defaultValue: true,
    },
    {
      id: 'secondaryGlowSpread',
      label: 'Secondary Glow Spread',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 25,
    },
    {
      id: 'secondaryGlowIntensity',
      label: 'Secondary Glow Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.4,
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let cardWidth = 300;
    let cardHeight = 200;
    let rx = 24;

    if (shapeType === 'pill') {
      cardWidth = 200;
      cardHeight = 60;
      rx = cardHeight / 2;
    } else if (shapeType === 'circle') {
      cardWidth = 200;
      cardHeight = 200;
      rx = cardWidth / 2;
    }

    const x = (width - cardWidth) / 2;
    const y = (height - cardHeight) / 2;

    const glow1Id = generateId('glow1');
    const glow2Id = generateId('glow2');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const defs = `
      <filter id="${glow1Id}">
        <feGaussianBlur stdDeviation="${params.glowSpread}" />
      </filter>
      ${
        params.secondaryGlowEnabled
          ? `<filter id="${glow2Id}">
        <feGaussianBlur stdDeviation="${params.secondaryGlowSpread}" />
      </filter>`
          : ''
      }
    `;

    const content = `
      <!-- Secondary glow (outer) -->
      ${
        params.secondaryGlowEnabled
          ? `<path d="${cardPath}"
        fill="none"
        stroke="${params.secondaryGlowColor}"
        stroke-width="${params.strokeWidth * 2}"
        opacity="${params.secondaryGlowIntensity}"
        filter="url(#${glow2Id})" />`
          : ''
      }

      <!-- Primary glow -->
      <path d="${cardPath}"
        fill="none"
        stroke="${params.glowColor}"
        stroke-width="${params.strokeWidth}"
        opacity="${params.glowIntensity}"
        filter="url(#${glow1Id})" />

      <!-- Inner fill -->
      <path d="${cardPath}"
        fill="${params.innerFillColor}" />

      <!-- Sharp outline -->
      <path d="${cardPath}"
        fill="none"
        stroke="${params.glowColor}"
        stroke-width="${params.strokeWidth}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const ambientGlow: EffectDefinition = {
  id: 'ambient_glow',
  name: 'Ambient Glow',
  category: 'glow',
  description: 'Soft colored haze behind object',
  params: [
    {
      id: 'glowColor',
      label: 'Glow Color',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
    {
      id: 'glowSize',
      label: 'Glow Size',
      type: 'number',
      min: 0,
      max: 200,
      step: 5,
      defaultValue: 80,
    },
    {
      id: 'glowBlur',
      label: 'Glow Blur',
      type: 'number',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 50,
    },
    {
      id: 'glowOpacity',
      label: 'Glow Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
    },
    {
      id: 'glowOffsetX',
      label: 'Glow Offset X',
      type: 'number',
      min: -100,
      max: 100,
      step: 5,
      defaultValue: 0,
    },
    {
      id: 'glowOffsetY',
      label: 'Glow Offset Y',
      type: 'number',
      min: -100,
      max: 100,
      step: 5,
      defaultValue: 0,
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let cardWidth = 300;
    let cardHeight = 200;
    let rx = 24;

    if (shapeType === 'pill') {
      cardWidth = 200;
      cardHeight = 60;
      rx = cardHeight / 2;
    } else if (shapeType === 'circle') {
      cardWidth = 200;
      cardHeight = 200;
      rx = cardWidth / 2;
    }

    const x = (width - cardWidth) / 2;
    const y = (height - cardHeight) / 2;

    const glowId = generateId('glow');
    const gradId = generateId('grad');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    // Glow ellipse dimensions
    const glowWidth = cardWidth + params.glowSize;
    const glowHeight = cardHeight + params.glowSize;
    const glowX = x - params.glowSize / 2 + params.glowOffsetX;
    const glowY = y - params.glowSize / 2 + params.glowOffsetY;

    const defs = `
      <filter id="${glowId}">
        <feGaussianBlur stdDeviation="${params.glowBlur}" />
      </filter>
      ${createRadialGradient(gradId, [
        { offset: 0, color: params.glowColor, opacity: params.glowOpacity },
        { offset: 0.7, color: params.glowColor, opacity: params.glowOpacity * 0.3 },
        { offset: 1, color: params.glowColor, opacity: 0 },
      ])}
    `;

    const content = `
      <!-- Ambient glow -->
      <ellipse cx="${glowX + glowWidth / 2}" cy="${glowY + glowHeight / 2}"
        rx="${glowWidth / 2}" ry="${glowHeight / 2}"
        fill="url(#${gradId})"
        filter="url(#${glowId})" />

      <!-- Card -->
      <path d="${cardPath}" fill="${params.cardColor}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const rimLight: EffectDefinition = {
  id: 'rim_light',
  name: 'Rim Light',
  category: 'glow',
  description: 'Thin bright rim around object',
  params: [
    {
      id: 'rimColor',
      label: 'Rim Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'rimWidth',
      label: 'Rim Width',
      type: 'number',
      min: 1,
      max: 20,
      step: 0.5,
      defaultValue: 6,
    },
    {
      id: 'intensity',
      label: 'Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.9,
    },
    {
      id: 'rimBlur',
      label: 'Rim Blur',
      type: 'number',
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 3,
    },
    {
      id: 'rimPosition',
      label: 'Rim Position',
      type: 'select',
      options: [
        { value: 'top', label: 'Top' },
        { value: 'bottom', label: 'Bottom' },
        { value: 'left', label: 'Left' },
        { value: 'right', label: 'Right' },
        { value: 'all', label: 'All Around' },
      ],
      defaultValue: 'top',
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#1a1a1a',
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let cardWidth = 300;
    let cardHeight = 200;
    let rx = 24;

    if (shapeType === 'pill') {
      cardWidth = 200;
      cardHeight = 60;
      rx = cardHeight / 2;
    } else if (shapeType === 'circle') {
      cardWidth = 200;
      cardHeight = 200;
      rx = cardWidth / 2;
    }

    const x = (width - cardWidth) / 2;
    const y = (height - cardHeight) / 2;

    const rimId = generateId('rim');
    const gradId = generateId('grad');
    const clipId = generateId('clip');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    // Create gradient based on position
    let gradient = '';
    if (params.rimPosition === 'top') {
      gradient = `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${params.rimColor}" stop-opacity="${params.intensity}" />
          <stop offset="30%" stop-color="${params.rimColor}" stop-opacity="0" />
        </linearGradient>
      `;
    } else if (params.rimPosition === 'bottom') {
      gradient = `
        <linearGradient id="${gradId}" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="${params.rimColor}" stop-opacity="${params.intensity}" />
          <stop offset="30%" stop-color="${params.rimColor}" stop-opacity="0" />
        </linearGradient>
      `;
    } else if (params.rimPosition === 'left') {
      gradient = `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${params.rimColor}" stop-opacity="${params.intensity}" />
          <stop offset="30%" stop-color="${params.rimColor}" stop-opacity="0" />
        </linearGradient>
      `;
    } else if (params.rimPosition === 'right') {
      gradient = `
        <linearGradient id="${gradId}" x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="${params.rimColor}" stop-opacity="${params.intensity}" />
          <stop offset="30%" stop-color="${params.rimColor}" stop-opacity="0" />
        </linearGradient>
      `;
    } else {
      gradient = createRadialGradient(gradId, [
        { offset: 0.7, color: params.rimColor, opacity: 0 },
        { offset: 1, color: params.rimColor, opacity: params.intensity },
      ]);
    }

    const defs = `
      <filter id="${rimId}">
        <feGaussianBlur stdDeviation="${params.rimBlur}" />
      </filter>
      ${gradient}
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Card -->
      <path d="${cardPath}" fill="${params.cardColor}" />

      <!-- Rim light stroke -->
      <path d="${cardPath}"
        fill="none"
        stroke="${params.rimColor}"
        stroke-width="${params.rimWidth}"
        opacity="${params.intensity}"
        filter="url(#${rimId})" />

      <!-- Rim gradient overlay -->
      <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="${rx}"
        fill="url(#${gradId})"
        clip-path="url(#${clipId})" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const glowEffects = [neonOutline, ambientGlow, rimLight];

import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createVectorNoise,
  createPaperGrain,
  wrapSVG,
} from '../utils/svgHelpers';

export const vectorNoiseOverlay: EffectDefinition = {
  id: 'vector_noise_overlay',
  name: 'Vector Noise Overlay',
  category: 'noise',
  description: 'Simulated noise using scattered tiny vector dots',
  params: [
    {
      id: 'noiseIntensity',
      label: 'Noise Intensity (Density)',
      type: 'number',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 30,
    },
    {
      id: 'dotSize',
      label: 'Dot Size',
      type: 'number',
      min: 0.1,
      max: 3,
      step: 0.1,
      defaultValue: 0.8,
    },
    {
      id: 'noiseOpacity',
      label: 'Noise Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.15,
    },
    {
      id: 'noiseColor',
      label: 'Noise Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 16,
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let cardWidth = 300;
    let cardHeight = 200;
    let rx = params.cornerRadius;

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

    const clipId = generateId('clip');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const noisePattern = createVectorNoise(
      cardWidth,
      cardHeight,
      params.noiseIntensity,
      params.dotSize,
      params.noiseOpacity
    );

    const defs = `
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Card base -->
      <path d="${cardPath}" fill="${params.cardColor}" />

      <!-- Noise overlay -->
      <g clip-path="url(#${clipId})" transform="translate(${x}, ${y})">
        <g fill="${params.noiseColor}">
          ${noisePattern}
        </g>
      </g>
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const paperGrain: EffectDefinition = {
  id: 'paper_grain',
  name: 'Paper Grain',
  category: 'noise',
  description: 'Subtle linear streak texture',
  params: [
    {
      id: 'lineDensity',
      label: 'Line Density',
      type: 'number',
      min: 0,
      max: 10,
      step: 0.1,
      defaultValue: 2,
    },
    {
      id: 'lineThickness',
      label: 'Line Thickness',
      type: 'number',
      min: 0.1,
      max: 2,
      step: 0.1,
      defaultValue: 0.5,
    },
    {
      id: 'lineOpacity',
      label: 'Line Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.08,
    },
    {
      id: 'angle',
      label: 'Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 45,
    },
    {
      id: 'lineColor',
      label: 'Line Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#f5f5dc',
    },
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 16,
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let cardWidth = 300;
    let cardHeight = 200;
    let rx = params.cornerRadius;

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

    const clipId = generateId('clip');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const grainPattern = createPaperGrain(
      cardWidth,
      cardHeight,
      params.lineDensity,
      params.lineThickness,
      params.angle,
      params.lineOpacity
    );

    const defs = `
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Card base -->
      <path d="${cardPath}" fill="${params.cardColor}" />

      <!-- Paper grain -->
      <g clip-path="url(#${clipId})" transform="translate(${x}, ${y})">
        <g stroke="${params.lineColor}">
          ${grainPattern}
        </g>
      </g>
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const noiseEffects = [vectorNoiseOverlay, paperGrain];

import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createLinearGradient,
  createRadialGradient,
  createBlurFilter,
  wrapSVG,
} from '../utils/svgHelpers';

export const holographicGradient: EffectDefinition = {
  id: 'holographic_gradient',
  name: 'Holographic Gradient',
  category: 'gradients',
  description: 'Multi-stop iridescent gradient fill',
  params: [
    {
      id: 'gradientType',
      label: 'Gradient Type',
      type: 'select',
      options: [
        { value: 'linear', label: 'Linear' },
        { value: 'radial', label: 'Radial' },
      ],
      defaultValue: 'linear',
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
      id: 'preset',
      label: 'Preset',
      type: 'select',
      options: [
        { value: 'rainbow', label: 'Rainbow' },
        { value: 'sunset', label: 'Sunset' },
        { value: 'ocean', label: 'Ocean' },
        { value: 'metallic', label: 'Metallic' },
      ],
      defaultValue: 'rainbow',
    },
    {
      id: 'metallicIntensity',
      label: 'Metallic Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.3,
    },
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 24,
    },
  ],
  render: (params, _options) => {
    const { shapeType } = _options;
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

    const gradId = generateId('grad');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    // Define preset gradient stops
    const presets: Record<string, Array<{ offset: number; color: string }>> = {
      rainbow: [
        { offset: 0, color: '#ff0080' },
        { offset: 0.2, color: '#ff8c00' },
        { offset: 0.4, color: '#ffd700' },
        { offset: 0.6, color: '#00ff00' },
        { offset: 0.8, color: '#00bfff' },
        { offset: 1, color: '#8a2be2' },
      ],
      sunset: [
        { offset: 0, color: '#ff6b35' },
        { offset: 0.3, color: '#f7931e' },
        { offset: 0.5, color: '#fdc830' },
        { offset: 0.7, color: '#f37335' },
        { offset: 1, color: '#004e92' },
      ],
      ocean: [
        { offset: 0, color: '#667eea' },
        { offset: 0.3, color: '#764ba2' },
        { offset: 0.6, color: '#f093fb' },
        { offset: 1, color: '#4facfe' },
      ],
      metallic: [
        { offset: 0, color: '#bdc3c7' },
        { offset: 0.3, color: '#ffffff' },
        { offset: 0.45, color: '#ecf0f1' },
        { offset: 0.5, color: '#ffffff' },
        { offset: 0.55, color: '#ecf0f1' },
        { offset: 0.7, color: '#bdc3c7' },
        { offset: 1, color: '#95a5a6' },
      ],
    };

    const stops = presets[params.preset] || presets.rainbow;

    let gradient = '';
    if (params.gradientType === 'linear') {
      gradient = createLinearGradient(gradId, params.angle, stops);
    } else {
      gradient = createRadialGradient(gradId, stops);
    }

    const defs = gradient;

    const content = `
      <!-- Holographic gradient -->
      <path d="${cardPath}" fill="url(#${gradId})" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const multiStopLinear: EffectDefinition = {
  id: 'multi_stop_linear',
  name: 'Multi-Stop Linear Gradient',
  category: 'gradients',
  description: 'Standard multi-stop gradient editor',
  params: [
    {
      id: 'angle',
      label: 'Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 90,
    },
    {
      id: 'color1',
      label: 'Color 1',
      type: 'color',
      defaultValue: '#667eea',
    },
    {
      id: 'color2',
      label: 'Color 2',
      type: 'color',
      defaultValue: '#764ba2',
    },
    {
      id: 'color3',
      label: 'Color 3',
      type: 'color',
      defaultValue: '#f093fb',
    },
    {
      id: 'color4',
      label: 'Color 4',
      type: 'color',
      defaultValue: '#4facfe',
    },
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 24,
    },
  ],
  render: (params, _options) => {
    const { shapeType } = _options;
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

    const gradId = generateId('grad');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const stops = [
      { offset: 0, color: params.color1 },
      { offset: 0.33, color: params.color2 },
      { offset: 0.66, color: params.color3 },
      { offset: 1, color: params.color4 },
    ];

    const defs = createLinearGradient(gradId, params.angle, stops);

    const content = `
      <path d="${cardPath}" fill="url(#${gradId})" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const gradientBorder: EffectDefinition = {
  id: 'gradient_border',
  name: 'Gradient Border',
  category: 'gradients',
  description: 'Card with gradient stroke around it',
  params: [
    {
      id: 'borderWidth',
      label: 'Border Width',
      type: 'number',
      min: 1,
      max: 20,
      step: 0.5,
      defaultValue: 4,
    },
    {
      id: 'angle',
      label: 'Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 135,
    },
    {
      id: 'color1',
      label: 'Color 1',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
    {
      id: 'color2',
      label: 'Color 2',
      type: 'color',
      defaultValue: '#4ecdc4',
    },
    {
      id: 'color3',
      label: 'Color 3',
      type: 'color',
      defaultValue: '#ffe66d',
    },
    {
      id: 'fillColor',
      label: 'Fill Color',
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
      defaultValue: 24,
    },
  ],
  render: (params, _options) => {
    const { shapeType } = _options;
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

    const gradId = generateId('grad');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const stops = [
      { offset: 0, color: params.color1 },
      { offset: 0.5, color: params.color2 },
      { offset: 1, color: params.color3 },
    ];

    const defs = createLinearGradient(gradId, params.angle, stops);

    const content = `
      <path d="${cardPath}" fill="${params.fillColor}" />
      <path d="${cardPath}"
        fill="none"
        stroke="url(#${gradId})"
        stroke-width="${params.borderWidth}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const fauxMeshBackground: EffectDefinition = {
  id: 'faux_mesh_background',
  name: 'Faux Mesh Background',
  category: 'gradients',
  description: 'Mesh-like background using overlapping radial gradients',
  params: [
    {
      id: 'blob1Color',
      label: 'Blob 1 Color',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
    {
      id: 'blob2Color',
      label: 'Blob 2 Color',
      type: 'color',
      defaultValue: '#4ecdc4',
    },
    {
      id: 'blob3Color',
      label: 'Blob 3 Color',
      type: 'color',
      defaultValue: '#ffe66d',
    },
    {
      id: 'blob4Color',
      label: 'Blob 4 Color',
      type: 'color',
      defaultValue: '#95e1d3',
    },
    {
      id: 'blurAmount',
      label: 'Blur Amount',
      type: 'number',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 60,
    },
    {
      id: 'opacity',
      label: 'Blob Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.7,
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const blur1Id = generateId('blur1');
    const blur2Id = generateId('blur2');
    const blur3Id = generateId('blur3');
    const blur4Id = generateId('blur4');

    const grad1Id = generateId('grad1');
    const grad2Id = generateId('grad2');
    const grad3Id = generateId('grad3');
    const grad4Id = generateId('grad4');

    const defs = `
      ${createBlurFilter(blur1Id, params.blurAmount)}
      ${createBlurFilter(blur2Id, params.blurAmount)}
      ${createBlurFilter(blur3Id, params.blurAmount)}
      ${createBlurFilter(blur4Id, params.blurAmount)}
      ${createRadialGradient(grad1Id, [
        { offset: 0, color: params.blob1Color, opacity: params.opacity },
        { offset: 1, color: params.blob1Color, opacity: 0 },
      ])}
      ${createRadialGradient(grad2Id, [
        { offset: 0, color: params.blob2Color, opacity: params.opacity },
        { offset: 1, color: params.blob2Color, opacity: 0 },
      ])}
      ${createRadialGradient(grad3Id, [
        { offset: 0, color: params.blob3Color, opacity: params.opacity },
        { offset: 1, color: params.blob3Color, opacity: 0 },
      ])}
      ${createRadialGradient(grad4Id, [
        { offset: 0, color: params.blob4Color, opacity: params.opacity },
        { offset: 1, color: params.blob4Color, opacity: 0 },
      ])}
    `;

    const content = `
      <!-- Background -->
      <rect width="${width}" height="${height}" fill="#ffffff" />

      <!-- Mesh blobs -->
      <circle cx="${width * 0.2}" cy="${height * 0.3}" r="200"
        fill="url(#${grad1Id})" filter="url(#${blur1Id})" />
      <circle cx="${width * 0.8}" cy="${height * 0.3}" r="180"
        fill="url(#${grad2Id})" filter="url(#${blur2Id})" />
      <circle cx="${width * 0.4}" cy="${height * 0.7}" r="220"
        fill="url(#${grad3Id})" filter="url(#${blur3Id})" />
      <circle cx="${width * 0.7}" cy="${height * 0.7}" r="190"
        fill="url(#${grad4Id})" filter="url(#${blur4Id})" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const gradientEffects = [holographicGradient, multiStopLinear, gradientBorder, fauxMeshBackground];

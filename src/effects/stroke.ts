import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createLinearGradient,
  wrapSVG,
} from '../utils/svgHelpers';

export const multiStrokeOutline: EffectDefinition = {
  id: 'multi_stroke_outline',
  name: 'Multi-Stroke Outline',
  category: 'stroke',
  description: 'Multiple stroke layers around a shape',
  params: [
    {
      id: 'baseFillColor',
      label: 'Base Fill Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'layer1Color',
      label: 'Layer 1 Color',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
    {
      id: 'layer1Width',
      label: 'Layer 1 Width',
      type: 'number',
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 8,
    },
    {
      id: 'layer1Opacity',
      label: 'Layer 1 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 1,
    },
    {
      id: 'layer2Color',
      label: 'Layer 2 Color',
      type: 'color',
      defaultValue: '#4ecdc4',
    },
    {
      id: 'layer2Width',
      label: 'Layer 2 Width',
      type: 'number',
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 16,
    },
    {
      id: 'layer2Opacity',
      label: 'Layer 2 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 1,
    },
    {
      id: 'layer3Color',
      label: 'Layer 3 Color',
      type: 'color',
      defaultValue: '#ffe66d',
    },
    {
      id: 'layer3Width',
      label: 'Layer 3 Width',
      type: 'number',
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 24,
    },
    {
      id: 'layer3Opacity',
      label: 'Layer 3 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 1,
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

    let cardWidth = 200;
    let cardHeight = 150;
    let rx = params.cornerRadius;

    if (shapeType === 'pill') {
      cardWidth = 180;
      cardHeight = 60;
      rx = cardHeight / 2;
    } else if (shapeType === 'circle') {
      cardWidth = 180;
      cardHeight = 180;
      rx = cardWidth / 2;
    }

    const x = (width - cardWidth) / 2;
    const y = (height - cardHeight) / 2;

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const content = `
      <!-- Layer 3 (outermost) -->
      ${
        params.layer3Width > 0
          ? `<path d="${cardPath}"
        fill="none"
        stroke="${params.layer3Color}"
        stroke-width="${params.layer3Width}"
        opacity="${params.layer3Opacity}" />`
          : ''
      }

      <!-- Layer 2 -->
      ${
        params.layer2Width > 0
          ? `<path d="${cardPath}"
        fill="none"
        stroke="${params.layer2Color}"
        stroke-width="${params.layer2Width}"
        opacity="${params.layer2Opacity}" />`
          : ''
      }

      <!-- Layer 1 (innermost) -->
      ${
        params.layer1Width > 0
          ? `<path d="${cardPath}"
        fill="none"
        stroke="${params.layer1Color}"
        stroke-width="${params.layer1Width}"
        opacity="${params.layer1Opacity}" />`
          : ''
      }

      <!-- Base fill -->
      <path d="${cardPath}" fill="${params.baseFillColor}" />
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const gradientStrokeText: EffectDefinition = {
  id: 'gradient_stroke_text',
  name: 'Gradient Stroke Text',
  category: 'stroke',
  description: 'Text with gradient stroke',
  params: [
    {
      id: 'text',
      label: 'Text',
      type: 'select',
      options: [
        { value: 'DESIGN', label: 'DESIGN' },
        { value: 'STUDIO', label: 'STUDIO' },
        { value: 'CREATE', label: 'CREATE' },
        { value: 'EFFECT', label: 'EFFECT' },
      ],
      defaultValue: 'DESIGN',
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
      id: 'strokeAngle',
      label: 'Gradient Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 45,
    },
    {
      id: 'color1',
      label: 'Gradient Color 1',
      type: 'color',
      defaultValue: '#667eea',
    },
    {
      id: 'color2',
      label: 'Gradient Color 2',
      type: 'color',
      defaultValue: '#764ba2',
    },
    {
      id: 'fillColor',
      label: 'Fill Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'noFill',
      label: 'No Fill (Transparent)',
      type: 'boolean',
      defaultValue: false,
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const gradId = generateId('grad');

    const defs = createLinearGradient(gradId, params.strokeAngle, [
      { offset: 0, color: params.color1 },
      { offset: 1, color: params.color2 },
    ]);

    const fill = params.noFill ? 'none' : params.fillColor;

    const content = `
      <text
        x="${width / 2}"
        y="${height / 2}"
        font-family="Arial, sans-serif"
        font-size="96"
        font-weight="bold"
        text-anchor="middle"
        dominant-baseline="middle"
        fill="${fill}"
        stroke="url(#${gradId})"
        stroke-width="${params.strokeWidth}">
        ${params.text}
      </text>
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const outlineText: EffectDefinition = {
  id: 'outline_text',
  name: 'Hollow Text / Outline Text',
  category: 'stroke',
  description: 'Text with outline only',
  params: [
    {
      id: 'text',
      label: 'Text',
      type: 'select',
      options: [
        { value: 'DESIGN', label: 'DESIGN' },
        { value: 'STUDIO', label: 'STUDIO' },
        { value: 'CREATE', label: 'CREATE' },
        { value: 'EFFECT', label: 'EFFECT' },
      ],
      defaultValue: 'EFFECT',
    },
    {
      id: 'strokeColor',
      label: 'Stroke Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'strokeWidth',
      label: 'Stroke Width',
      type: 'number',
      min: 1,
      max: 10,
      step: 0.5,
      defaultValue: 2,
    },
    {
      id: 'cornerStyle',
      label: 'Corner Style',
      type: 'select',
      options: [
        { value: 'round', label: 'Round' },
        { value: 'miter', label: 'Miter' },
        { value: 'bevel', label: 'Bevel' },
      ],
      defaultValue: 'round',
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const content = `
      <text
        x="${width / 2}"
        y="${height / 2}"
        font-family="Arial, sans-serif"
        font-size="96"
        font-weight="bold"
        text-anchor="middle"
        dominant-baseline="middle"
        fill="none"
        stroke="${params.strokeColor}"
        stroke-width="${params.strokeWidth}"
        stroke-linejoin="${params.cornerStyle}">
        ${params.text}
      </text>
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const fauxExtrude: EffectDefinition = {
  id: 'faux_extrude',
  name: 'Faux 3D Extrude',
  category: 'stroke',
  description: 'Pseudo 3D extrusion via stacked copies',
  params: [
    {
      id: 'depth',
      label: 'Depth',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'angle',
      label: 'Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 225,
    },
    {
      id: 'shadeColor',
      label: 'Shade Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'shadeOpacity',
      label: 'Shade Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.3,
    },
    {
      id: 'steps',
      label: 'Steps',
      type: 'number',
      min: 1,
      max: 50,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'topColor',
      label: 'Top Color',
      type: 'color',
      defaultValue: '#ff6b6b',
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
  render: (params, _options) => {
    const { shapeType } = _options;
    const width = 800;
    const height = 600;

    let cardWidth = 200;
    let cardHeight = 150;
    let rx = params.cornerRadius;

    if (shapeType === 'pill') {
      cardWidth = 180;
      cardHeight = 60;
      rx = cardHeight / 2;
    } else if (shapeType === 'circle') {
      cardWidth = 180;
      cardHeight = 180;
      rx = cardWidth / 2;
    }

    const x = (width - cardWidth) / 2;
    const y = (height - cardHeight) / 2;

    const angleRad = (params.angle * Math.PI) / 180;
    const stepLength = params.depth / params.steps;
    const dx = Math.cos(angleRad) * stepLength;
    const dy = Math.sin(angleRad) * stepLength;

    let extrusion = '';
    for (let i = params.steps; i > 0; i--) {
      const offsetX = dx * i;
      const offsetY = dy * i;
      const layerPath = createRoundedRectPath(x + offsetX, y + offsetY, cardWidth, cardHeight, rx);

      extrusion += `<path d="${layerPath}" fill="${params.shadeColor}" opacity="${params.shadeOpacity / params.steps * i}" />`;
    }

    const topPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const content = `
      ${extrusion}
      <path d="${topPath}" fill="${params.topColor}" />
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const halftoneDotLayer: EffectDefinition = {
  id: 'halftone_dot_layer',
  name: 'Halftone Dot Layer',
  category: 'stroke',
  description: 'Simple radial halftone dots overlay',
  params: [
    {
      id: 'dotCountRadial',
      label: 'Radial Dot Count',
      type: 'number',
      min: 5,
      max: 30,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'dotMinSize',
      label: 'Min Dot Size',
      type: 'number',
      min: 1,
      max: 10,
      step: 0.5,
      defaultValue: 2,
    },
    {
      id: 'dotMaxSize',
      label: 'Max Dot Size',
      type: 'number',
      min: 5,
      max: 30,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'spreadRadius',
      label: 'Spread Radius',
      type: 'number',
      min: 50,
      max: 400,
      step: 10,
      defaultValue: 200,
    },
    {
      id: 'dotColor',
      label: 'Dot Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'dotOpacity',
      label: 'Dot Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
    },
    {
      id: 'backgroundColor',
      label: 'Background Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const centerX = width / 2;
    const centerY = height / 2;

    let dots = '';
    const rings = 8;
    const dotsPerRing = params.dotCountRadial;

    for (let ring = 0; ring < rings; ring++) {
      const radius = (params.spreadRadius / rings) * (ring + 1);
      const numDots = dotsPerRing * (ring + 1);

      for (let i = 0; i < numDots; i++) {
        const angle = (i / numDots) * Math.PI * 2;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        // Size decreases from center
        const progress = ring / rings;
        const dotSize =
          params.dotMaxSize - (params.dotMaxSize - params.dotMinSize) * progress;

        dots += `<circle cx="${x}" cy="${y}" r="${dotSize / 2}" fill="${params.dotColor}" opacity="${params.dotOpacity}" />`;
      }
    }

    const content = `
      <rect width="${width}" height="${height}" fill="${params.backgroundColor}" />
      ${dots}
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const strokeEffects = [
  multiStrokeOutline,
  gradientStrokeText,
  outlineText,
  fauxExtrude,
  halftoneDotLayer,
];

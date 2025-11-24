import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createLinearGradient,
  createBlurFilter,
  wrapSVG,
} from '../utils/svgHelpers';

export const insetShadow: EffectDefinition = {
  id: 'inset_shadow',
  name: 'Inset Shadow / Cutout',
  category: 'inset',
  description: 'Cutout effect on a surface',
  params: [
    {
      id: 'surfaceColor',
      label: 'Surface Color',
      type: 'color',
      defaultValue: '#e0e0e0',
    },
    {
      id: 'insetDepth',
      label: 'Inset Depth',
      type: 'number',
      min: 0,
      max: 20,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'shadowColor',
      label: 'Shadow Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'highlightColor',
      label: 'Highlight Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'softness',
      label: 'Softness',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 10,
    },
    {
      id: 'angle',
      label: 'Light Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 135,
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

    const angleRad = (params.angle * Math.PI) / 180;
    const offsetX = Math.cos(angleRad) * params.insetDepth;
    const offsetY = Math.sin(angleRad) * params.insetDepth;

    const blurId = generateId('blur');
    const clipId = generateId('clip');
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);
    const shadowPath = createRoundedRectPath(x + offsetX, y + offsetY, cardWidth, cardHeight, rx);
    const highlightPath = createRoundedRectPath(x - offsetX, y - offsetY, cardWidth, cardHeight, rx);

    const defs = `
      ${createBlurFilter(blurId, params.softness)}
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Surface -->
      <rect width="${width}" height="${height}" fill="${params.surfaceColor}" />

      <!-- Inset cutout -->
      <g clip-path="url(#${clipId})">
        <!-- Shadow -->
        <path d="${shadowPath}"
          fill="${params.shadowColor}"
          opacity="0.3"
          filter="url(#${blurId})" />

        <!-- Highlight -->
        <path d="${highlightPath}"
          fill="${params.highlightColor}"
          opacity="0.4"
          filter="url(#${blurId})" />

        <!-- Inset surface -->
        <path d="${cardPath}" fill="${params.surfaceColor}" opacity="0.8" />
      </g>
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const neumorphicSurface: EffectDefinition = {
  id: 'neumorphic_surface',
  name: 'Neumorphic Surface',
  category: 'inset',
  description: 'Raised or sunken elements on a flat background',
  params: [
    {
      id: 'surfaceColor',
      label: 'Surface Color',
      type: 'color',
      defaultValue: '#e0e0e0',
    },
    {
      id: 'mode',
      label: 'Mode',
      type: 'select',
      options: [
        { value: 'raised', label: 'Raised' },
        { value: 'sunken', label: 'Sunken' },
      ],
      defaultValue: 'raised',
    },
    {
      id: 'shadowDistance',
      label: 'Shadow Distance',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 12,
    },
    {
      id: 'blur',
      label: 'Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'intensity',
      label: 'Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.25,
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

    const dist = params.shadowDistance;
    const lightBlurId = generateId('lightBlur');
    const darkBlurId = generateId('darkBlur');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);
    const darkShadowPath = createRoundedRectPath(x + dist, y + dist, cardWidth, cardHeight, rx);
    const lightShadowPath = createRoundedRectPath(x - dist, y - dist, cardWidth, cardHeight, rx);

    const defs = `
      ${createBlurFilter(lightBlurId, params.blur)}
      ${createBlurFilter(darkBlurId, params.blur)}
    `;

    let shadows = '';
    if (params.mode === 'raised') {
      shadows = `
        <!-- Dark shadow (bottom-right) -->
        <path d="${darkShadowPath}"
          fill="#000000"
          opacity="${params.intensity}"
          filter="url(#${darkBlurId})" />

        <!-- Light shadow (top-left) -->
        <path d="${lightShadowPath}"
          fill="#ffffff"
          opacity="${params.intensity * 0.8}"
          filter="url(#${lightBlurId})" />
      `;
    } else {
      shadows = `
        <!-- Inverted for sunken -->
        <path d="${lightShadowPath}"
          fill="#000000"
          opacity="${params.intensity}"
          filter="url(#${lightBlurId})" />

        <path d="${darkShadowPath}"
          fill="#ffffff"
          opacity="${params.intensity * 0.8}"
          filter="url(#${darkBlurId})" />
      `;
    }

    const content = `
      <!-- Background -->
      <rect width="${width}" height="${height}" fill="${params.surfaceColor}" />

      ${shadows}

      <!-- Element -->
      <path d="${cardPath}" fill="${params.surfaceColor}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const innerShadowCard: EffectDefinition = {
  id: 'inner_shadow_card',
  name: 'Inner Shadow Card',
  category: 'inset',
  description: 'Card with inner shadow around edges',
  params: [
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'innerShadowColor',
      label: 'Inner Shadow Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'depth',
      label: 'Depth',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 12,
    },
    {
      id: 'blur',
      label: 'Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'insetSpread',
      label: 'Inset Spread',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'opacity',
      label: 'Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.25,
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

    const blurId = generateId('blur');
    const clipId = generateId('clip');
    const gradId = generateId('grad');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);
    const innerPath = createRoundedRectPath(
      x + params.insetSpread,
      y + params.insetSpread + params.depth,
      cardWidth - params.insetSpread * 2,
      cardHeight - params.insetSpread * 2,
      Math.max(0, rx - params.insetSpread)
    );

    const defs = `
      ${createBlurFilter(blurId, params.blur)}
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
      ${createLinearGradient(gradId, 180, [
        { offset: 0, color: params.innerShadowColor, opacity: params.opacity * 0.5 },
        { offset: 0.5, color: params.innerShadowColor, opacity: 0 },
      ])}
    `;

    const content = `
      <!-- Card -->
      <path d="${cardPath}" fill="${params.cardColor}" />

      <!-- Inner shadow -->
      <g clip-path="url(#${clipId})">
        <path d="${innerPath}"
          fill="${params.innerShadowColor}"
          opacity="${params.opacity}"
          filter="url(#${blurId})" />

        <!-- Top gradient fade -->
        <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight * 0.3}" rx="${rx}"
          fill="url(#${gradId})" />
      </g>
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const insetEffects = [insetShadow, neumorphicSurface, innerShadowCard];

import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createDropShadowFilter,
  wrapSVG,
} from '../utils/svgHelpers';

export const softElevationCard: EffectDefinition = {
  id: 'soft_elevation_card',
  name: 'Soft Elevation Card',
  category: 'shadows',
  description: 'Card with multiple soft shadow layers for elevation',
  params: [
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 16,
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'shadowColor',
      label: 'Shadow Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'layer1Blur',
      label: 'Layer 1 Blur',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'layer1OffsetY',
      label: 'Layer 1 Offset Y',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 4,
    },
    {
      id: 'layer1Opacity',
      label: 'Layer 1 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.15,
    },
    {
      id: 'layer2Blur',
      label: 'Layer 2 Blur',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'layer2OffsetY',
      label: 'Layer 2 Offset Y',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 10,
    },
    {
      id: 'layer2Opacity',
      label: 'Layer 2 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.1,
    },
    {
      id: 'layer3Enabled',
      label: 'Enable Layer 3',
      type: 'boolean',
      defaultValue: true,
    },
    {
      id: 'layer3Blur',
      label: 'Layer 3 Blur',
      type: 'number',
      min: 0,
      max: 50,
      step: 1,
      defaultValue: 35,
    },
    {
      id: 'layer3OffsetY',
      label: 'Layer 3 Offset Y',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'layer3Opacity',
      label: 'Layer 3 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.05,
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

    const shadow1Id = generateId('shadow1');
    const shadow2Id = generateId('shadow2');
    const shadow3Id = generateId('shadow3');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const defs = `
      ${createDropShadowFilter(
        shadow1Id,
        0,
        params.layer1OffsetY,
        params.layer1Blur,
        params.shadowColor,
        params.layer1Opacity
      )}
      ${createDropShadowFilter(
        shadow2Id,
        0,
        params.layer2OffsetY,
        params.layer2Blur,
        params.shadowColor,
        params.layer2Opacity
      )}
      ${
        params.layer3Enabled
          ? createDropShadowFilter(
              shadow3Id,
              0,
              params.layer3OffsetY,
              params.layer3Blur,
              params.shadowColor,
              params.layer3Opacity
            )
          : ''
      }
    `;

    const content = `
      <!-- Shadows -->
      ${params.layer3Enabled ? `<path d="${cardPath}" fill="${params.shadowColor}" opacity="0" filter="url(#${shadow3Id})" />` : ''}
      <path d="${cardPath}" fill="${params.shadowColor}" opacity="0" filter="url(#${shadow2Id})" />
      <path d="${cardPath}" fill="${params.shadowColor}" opacity="0" filter="url(#${shadow1Id})" />

      <!-- Card -->
      <path d="${cardPath}" fill="${params.cardColor}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const longShadow: EffectDefinition = {
  id: 'long_shadow',
  name: 'Long Shadow',
  category: 'shadows',
  description: 'Geometric long shadow effect',
  params: [
    {
      id: 'shadowLength',
      label: 'Shadow Length',
      type: 'number',
      min: 0,
      max: 300,
      step: 5,
      defaultValue: 120,
    },
    {
      id: 'shadowAngle',
      label: 'Shadow Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 135,
    },
    {
      id: 'shadowColor',
      label: 'Shadow Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'shadowOpacity',
      label: 'Shadow Opacity',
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
      max: 100,
      step: 1,
      defaultValue: 60,
    },
    {
      id: 'elementSize',
      label: 'Element Size',
      type: 'number',
      min: 50,
      max: 200,
      step: 10,
      defaultValue: 100,
    },
    {
      id: 'elementColor',
      label: 'Element Color',
      type: 'color',
      defaultValue: '#4a90e2',
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    const size = params.elementSize;
    const x = (width - size) / 2;
    const y = (height - size) / 2;

    const angleRad = (params.shadowAngle * Math.PI) / 180;
    const stepLength = params.shadowLength / params.steps;
    const dx = Math.cos(angleRad) * stepLength;
    const dy = Math.sin(angleRad) * stepLength;

    let shadowPath = '';
    const opacityStep = params.shadowOpacity / params.steps;

    // Generate shadow steps
    for (let i = params.steps; i > 0; i--) {
      const offsetX = dx * i;
      const offsetY = dy * i;
      const opacity = opacityStep * (params.steps - i + 1) / params.steps;

      if (shapeType === 'circle') {
        const cx = x + size / 2 + offsetX;
        const cy = y + size / 2 + offsetY;
        shadowPath += `<circle cx="${cx}" cy="${cy}" r="${size / 2}" fill="${params.shadowColor}" opacity="${opacity}" />`;
      } else {
        const rx = shapeType === 'pill' ? size / 2 : 16;
        shadowPath += `<rect x="${x + offsetX}" y="${y + offsetY}" width="${size}" height="${size}" rx="${rx}" fill="${params.shadowColor}" opacity="${opacity}" />`;
      }
    }

    // Main element
    let mainElement = '';
    if (shapeType === 'circle') {
      const cx = x + size / 2;
      const cy = y + size / 2;
      mainElement = `<circle cx="${cx}" cy="${cy}" r="${size / 2}" fill="${params.elementColor}" />`;
    } else {
      const rx = shapeType === 'pill' ? size / 2 : 16;
      mainElement = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${rx}" fill="${params.elementColor}" />`;
    }

    const content = `
      ${shadowPath}
      ${mainElement}
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const doubleDropShadow: EffectDefinition = {
  id: 'double_drop_shadow',
  name: 'Double Drop Shadow',
  category: 'shadows',
  description: 'Two stacked shadows in different directions',
  params: [
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 16,
    },
    {
      id: 'cardColor',
      label: 'Card Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'shadow1Color',
      label: 'Shadow 1 Color',
      type: 'color',
      defaultValue: '#ff006e',
    },
    {
      id: 'shadow1OffsetX',
      label: 'Shadow 1 Offset X',
      type: 'number',
      min: -30,
      max: 30,
      step: 1,
      defaultValue: -8,
    },
    {
      id: 'shadow1OffsetY',
      label: 'Shadow 1 Offset Y',
      type: 'number',
      min: -30,
      max: 30,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'shadow1Blur',
      label: 'Shadow 1 Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'shadow1Opacity',
      label: 'Shadow 1 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
    },
    {
      id: 'shadow2Color',
      label: 'Shadow 2 Color',
      type: 'color',
      defaultValue: '#3a86ff',
    },
    {
      id: 'shadow2OffsetX',
      label: 'Shadow 2 Offset X',
      type: 'number',
      min: -30,
      max: 30,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'shadow2OffsetY',
      label: 'Shadow 2 Offset Y',
      type: 'number',
      min: -30,
      max: 30,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'shadow2Blur',
      label: 'Shadow 2 Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 15,
    },
    {
      id: 'shadow2Opacity',
      label: 'Shadow 2 Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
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

    const shadow1Id = generateId('shadow1');
    const shadow2Id = generateId('shadow2');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const defs = `
      ${createDropShadowFilter(
        shadow1Id,
        params.shadow1OffsetX,
        params.shadow1OffsetY,
        params.shadow1Blur,
        params.shadow1Color,
        params.shadow1Opacity
      )}
      ${createDropShadowFilter(
        shadow2Id,
        params.shadow2OffsetX,
        params.shadow2OffsetY,
        params.shadow2Blur,
        params.shadow2Color,
        params.shadow2Opacity
      )}
    `;

    const content = `
      <!-- Shadows -->
      <path d="${cardPath}" fill="${params.shadow2Color}" opacity="0" filter="url(#${shadow2Id})" />
      <path d="${cardPath}" fill="${params.shadow1Color}" opacity="0" filter="url(#${shadow1Id})" />

      <!-- Card -->
      <path d="${cardPath}" fill="${params.cardColor}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const shadowEffects = [softElevationCard, longShadow, doubleDropShadow];

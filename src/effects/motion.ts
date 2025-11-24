import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  wrapSVG,
} from '../utils/svgHelpers';

export const motionTrail: EffectDefinition = {
  id: 'motion_trail',
  name: 'Motion Trail',
  category: 'motion',
  description: 'Object with trailing copies to show movement',
  params: [
    {
      id: 'directionAngle',
      label: 'Direction Angle',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 180,
    },
    {
      id: 'trailLength',
      label: 'Trail Length',
      type: 'number',
      min: 0,
      max: 300,
      step: 5,
      defaultValue: 150,
    },
    {
      id: 'trailSteps',
      label: 'Trail Steps',
      type: 'number',
      min: 3,
      max: 20,
      step: 1,
      defaultValue: 8,
    },
    {
      id: 'trailOpacityStart',
      label: 'Trail Opacity Start',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.5,
    },
    {
      id: 'trailOpacityEnd',
      label: 'Trail Opacity End',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.05,
    },
    {
      id: 'trailBlur',
      label: 'Trail Blur',
      type: 'number',
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 2,
    },
    {
      id: 'elementColor',
      label: 'Element Color',
      type: 'color',
      defaultValue: '#4a90e2',
    },
    {
      id: 'trailColor',
      label: 'Trail Color',
      type: 'color',
      defaultValue: '#4a90e2',
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let elementSize = 80;
    let rx = 16;

    if (shapeType === 'pill') {
      rx = elementSize / 2;
    } else if (shapeType === 'circle') {
      rx = elementSize / 2;
    }

    const x = (width - elementSize) / 2;
    const y = (height - elementSize) / 2;

    const angleRad = (params.directionAngle * Math.PI) / 180;
    const stepLength = params.trailLength / params.trailSteps;
    const dx = Math.cos(angleRad) * stepLength;
    const dy = Math.sin(angleRad) * stepLength;

    const blurId = generateId('blur');

    let defs = '';
    if (params.trailBlur > 0) {
      defs = `
        <filter id="${blurId}">
          <feGaussianBlur stdDeviation="${params.trailBlur}" />
        </filter>
      `;
    }

    let trails = '';
    for (let i = params.trailSteps; i > 0; i--) {
      const offsetX = dx * i;
      const offsetY = dy * i;
      const progress = i / params.trailSteps;
      const opacity =
        params.trailOpacityStart +
        (params.trailOpacityEnd - params.trailOpacityStart) * progress;

      const trailPath = createRoundedRectPath(
        x + offsetX,
        y + offsetY,
        elementSize,
        elementSize,
        rx
      );

      trails += `<path d="${trailPath}" fill="${params.trailColor}" opacity="${opacity}" ${
        params.trailBlur > 0 ? `filter="url(#${blurId})"` : ''
      } />`;
    }

    const elementPath = createRoundedRectPath(x, y, elementSize, elementSize, rx);

    const content = `
      ${trails}
      <path d="${elementPath}" fill="${params.elementColor}" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const speedLines: EffectDefinition = {
  id: 'speed_lines',
  name: 'Speed Lines Background',
  category: 'motion',
  description: 'Rays radiating from object',
  params: [
    {
      id: 'lineCount',
      label: 'Line Count',
      type: 'number',
      min: 5,
      max: 50,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'angleSpread',
      label: 'Angle Spread',
      type: 'number',
      min: 0,
      max: 180,
      step: 5,
      defaultValue: 60,
    },
    {
      id: 'lineLength',
      label: 'Line Length',
      type: 'number',
      min: 50,
      max: 400,
      step: 10,
      defaultValue: 200,
    },
    {
      id: 'lineThickness',
      label: 'Line Thickness',
      type: 'number',
      min: 1,
      max: 10,
      step: 0.5,
      defaultValue: 3,
    },
    {
      id: 'lineOpacity',
      label: 'Line Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.3,
    },
    {
      id: 'lineColor',
      label: 'Line Color',
      type: 'color',
      defaultValue: '#000000',
    },
    {
      id: 'centerDirection',
      label: 'Center Direction',
      type: 'number',
      min: 0,
      max: 360,
      step: 1,
      defaultValue: 180,
    },
    {
      id: 'elementColor',
      label: 'Element Color',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
  ],
  render: (params, options) => {
    const { shapeType } = options;
    const width = 800;
    const height = 600;

    let elementSize = 100;
    let rx = 16;

    if (shapeType === 'pill') {
      rx = elementSize / 2;
    } else if (shapeType === 'circle') {
      rx = elementSize / 2;
    }

    const centerX = width / 2;
    const centerY = height / 2;

    const startAngle = params.centerDirection - params.angleSpread / 2;

    let lines = '';
    for (let i = 0; i < params.lineCount; i++) {
      const angle = startAngle + (params.angleSpread * i) / (params.lineCount - 1);
      const angleRad = (angle * Math.PI) / 180;

      const length = params.lineLength * (0.7 + Math.random() * 0.3);

      const startX = centerX + Math.cos(angleRad) * elementSize;
      const startY = centerY + Math.sin(angleRad) * elementSize;
      const endX = centerX + Math.cos(angleRad) * (elementSize + length);
      const endY = centerY + Math.sin(angleRad) * (elementSize + length);

      const lineOp = params.lineOpacity * (0.7 + Math.random() * 0.3);

      lines += `<line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}"
        stroke="${params.lineColor}"
        stroke-width="${params.lineThickness}"
        opacity="${lineOp}"
        stroke-linecap="round" />`;
    }

    const x = (width - elementSize) / 2;
    const y = (height - elementSize) / 2;
    const elementPath = createRoundedRectPath(x, y, elementSize, elementSize, rx);

    const content = `
      ${lines}
      <path d="${elementPath}" fill="${params.elementColor}" />
    `;

    return { svg: wrapSVG(content, width, height, '') };
  },
};

export const motionEffects = [motionTrail, speedLines];

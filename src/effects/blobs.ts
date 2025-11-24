import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  generateBlobPoints,
  pointsToSmoothPath,
  createLinearGradient,
  createRadialGradient,
  createBlurFilter,
  wrapSVG,
} from '../utils/svgHelpers';

export const liquidBlob: EffectDefinition = {
  id: 'liquid_blob',
  name: 'Liquid Gradient Blob',
  category: 'blobs',
  description: 'Organic gradient blob',
  params: [
    {
      id: 'blobPoints',
      label: 'Blob Points',
      type: 'number',
      min: 3,
      max: 12,
      step: 1,
      defaultValue: 6,
    },
    {
      id: 'blobSmoothness',
      label: 'Blob Smoothness (Randomness)',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.4,
    },
    {
      id: 'gradientType',
      label: 'Gradient Type',
      type: 'select',
      options: [
        { value: 'linear', label: 'Linear' },
        { value: 'radial', label: 'Radial' },
      ],
      defaultValue: 'radial',
    },
    {
      id: 'gradientAngle',
      label: 'Gradient Angle',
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
      defaultValue: '#667eea',
    },
    {
      id: 'color2',
      label: 'Color 2',
      type: 'color',
      defaultValue: '#764ba2',
    },
    {
      id: 'blur',
      label: 'Blur',
      type: 'number',
      min: 0,
      max: 30,
      step: 1,
      defaultValue: 5,
    },
    {
      id: 'blobSize',
      label: 'Blob Size',
      type: 'number',
      min: 50,
      max: 300,
      step: 10,
      defaultValue: 150,
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = params.blobSize;

    const points = generateBlobPoints(
      centerX,
      centerY,
      radius,
      params.blobPoints,
      params.blobSmoothness
    );

    const blobPath = pointsToSmoothPath(points, true);

    const gradId = generateId('grad');
    const blurId = generateId('blur');

    let gradient = '';
    if (params.gradientType === 'linear') {
      gradient = createLinearGradient(gradId, params.gradientAngle, [
        { offset: 0, color: params.color1 },
        { offset: 1, color: params.color2 },
      ]);
    } else {
      gradient = createRadialGradient(gradId, [
        { offset: 0, color: params.color1 },
        { offset: 1, color: params.color2 },
      ]);
    }

    const defs = `
      ${gradient}
      ${params.blur > 0 ? createBlurFilter(blurId, params.blur) : ''}
    `;

    const content = `
      <path d="${blobPath}"
        fill="url(#${gradId})"
        ${params.blur > 0 ? `filter="url(#${blurId})"` : ''} />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const layeredBlobs: EffectDefinition = {
  id: 'layered_blobs',
  name: 'Layered Blobs',
  category: 'blobs',
  description: 'Several overlapping blobs with different colors',
  params: [
    {
      id: 'blob1Color',
      label: 'Blob 1 Color',
      type: 'color',
      defaultValue: '#ff6b6b',
    },
    {
      id: 'blob1Scale',
      label: 'Blob 1 Scale',
      type: 'number',
      min: 0.5,
      max: 2,
      step: 0.1,
      defaultValue: 1.2,
    },
    {
      id: 'blob1OffsetX',
      label: 'Blob 1 Offset X',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: -60,
    },
    {
      id: 'blob1OffsetY',
      label: 'Blob 1 Offset Y',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: -40,
    },
    {
      id: 'blob2Color',
      label: 'Blob 2 Color',
      type: 'color',
      defaultValue: '#4ecdc4',
    },
    {
      id: 'blob2Scale',
      label: 'Blob 2 Scale',
      type: 'number',
      min: 0.5,
      max: 2,
      step: 0.1,
      defaultValue: 1.0,
    },
    {
      id: 'blob2OffsetX',
      label: 'Blob 2 Offset X',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: 50,
    },
    {
      id: 'blob2OffsetY',
      label: 'Blob 2 Offset Y',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: 20,
    },
    {
      id: 'blob3Color',
      label: 'Blob 3 Color',
      type: 'color',
      defaultValue: '#ffe66d',
    },
    {
      id: 'blob3Scale',
      label: 'Blob 3 Scale',
      type: 'number',
      min: 0.5,
      max: 2,
      step: 0.1,
      defaultValue: 0.8,
    },
    {
      id: 'blob3OffsetX',
      label: 'Blob 3 Offset X',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: 0,
    },
    {
      id: 'blob3OffsetY',
      label: 'Blob 3 Offset Y',
      type: 'number',
      min: -200,
      max: 200,
      step: 10,
      defaultValue: 60,
    },
    {
      id: 'blurAmount',
      label: 'Blur Amount',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 15,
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

    const centerX = width / 2;
    const centerY = height / 2;
    const baseRadius = 100;

    // Generate three blobs
    const blob1Points = generateBlobPoints(
      centerX + params.blob1OffsetX,
      centerY + params.blob1OffsetY,
      baseRadius * params.blob1Scale,
      6,
      0.4
    );
    const blob2Points = generateBlobPoints(
      centerX + params.blob2OffsetX,
      centerY + params.blob2OffsetY,
      baseRadius * params.blob2Scale,
      7,
      0.35
    );
    const blob3Points = generateBlobPoints(
      centerX + params.blob3OffsetX,
      centerY + params.blob3OffsetY,
      baseRadius * params.blob3Scale,
      5,
      0.45
    );

    const blob1Path = pointsToSmoothPath(blob1Points, true);
    const blob2Path = pointsToSmoothPath(blob2Points, true);
    const blob3Path = pointsToSmoothPath(blob3Points, true);

    const blurId = generateId('blur');

    const defs = params.blurAmount > 0 ? createBlurFilter(blurId, params.blurAmount) : '';

    const filterAttr = params.blurAmount > 0 ? `filter="url(#${blurId})"` : '';

    const content = `
      <path d="${blob1Path}"
        fill="${params.blob1Color}"
        opacity="${params.opacity}"
        ${filterAttr} />
      <path d="${blob2Path}"
        fill="${params.blob2Color}"
        opacity="${params.opacity}"
        ${filterAttr} />
      <path d="${blob3Path}"
        fill="${params.blob3Color}"
        opacity="${params.opacity}"
        ${filterAttr} />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const blobEffects = [liquidBlob, layeredBlobs];

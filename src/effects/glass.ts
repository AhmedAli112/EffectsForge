import type { EffectDefinition } from '../types/effects';
import {
  generateId,
  createRoundedRectPath,
  createBlurFilter,
  createDropShadowFilter,
  createLinearGradient,
  wrapSVG,
} from '../utils/svgHelpers';

export const brightGlassCard: EffectDefinition = {
  id: 'bright_glass_card',
  name: 'Bright Glass Card',
  category: 'glass',
  description: 'Frosted glass card with blur, tint, inner highlight, and shadow',
  params: [
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 24,
    },
    {
      id: 'cardTintColor',
      label: 'Tint Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'tintOpacity',
      label: 'Tint Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.3,
    },
    {
      id: 'glassBlur',
      label: 'Glass Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 10,
    },
    {
      id: 'borderColor',
      label: 'Border Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'borderOpacity',
      label: 'Border Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.5,
    },
    {
      id: 'borderWidth',
      label: 'Border Width',
      type: 'number',
      min: 0,
      max: 4,
      step: 0.5,
      defaultValue: 1,
    },
    {
      id: 'innerHighlightIntensity',
      label: 'Inner Highlight',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
    },
    {
      id: 'shadowOffsetX',
      label: 'Shadow Offset X',
      type: 'number',
      min: -20,
      max: 20,
      step: 1,
      defaultValue: 0,
    },
    {
      id: 'shadowOffsetY',
      label: 'Shadow Offset Y',
      type: 'number',
      min: -20,
      max: 20,
      step: 1,
      defaultValue: 10,
    },
    {
      id: 'shadowBlur',
      label: 'Shadow Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 20,
    },
    {
      id: 'shadowOpacity',
      label: 'Shadow Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.2,
    },
  ],
  render: (params, _options) => {
    const { shapeType } = _options;
    const width = 800;
    const height = 600;

    // Calculate dimensions based on shape type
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

    // Generate IDs
    const blurId = generateId('blur');
    const shadowId = generateId('shadow');
    const highlightGradId = generateId('highlight');
    const clipId = generateId('clip');

    // Create paths
    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    // Defs
    const defs = `
      ${createBlurFilter(blurId, params.glassBlur)}
      ${createDropShadowFilter(
        shadowId,
        params.shadowOffsetX,
        params.shadowOffsetY,
        params.shadowBlur,
        '#000000',
        params.shadowOpacity
      )}
      ${createLinearGradient(highlightGradId, 180, [
        { offset: 0, color: '#ffffff', opacity: params.innerHighlightIntensity },
        { offset: 0.5, color: '#ffffff', opacity: 0 },
      ])}
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    // Main content
    const content = `
      <!-- Shadow -->
      <path d="${cardPath}" fill="#000000" opacity="${params.shadowOpacity}"
        filter="url(#${shadowId})" />

      <!-- Background blur effect (simulated) -->
      <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="${rx}"
        fill="#f0f0f0" opacity="0.1" filter="url(#${blurId})" />

      <!-- Card base with tint -->
      <path d="${cardPath}"
        fill="${params.cardTintColor}"
        opacity="${params.tintOpacity}" />

      <!-- Border -->
      ${
        params.borderWidth > 0
          ? `<path d="${cardPath}"
          fill="none"
          stroke="${params.borderColor}"
          stroke-width="${params.borderWidth}"
          opacity="${params.borderOpacity}" />`
          : ''
      }

      <!-- Inner highlight -->
      <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight * 0.5}" rx="${rx}"
        fill="url(#${highlightGradId})" clip-path="url(#${clipId})" />
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const darkGlassCard: EffectDefinition = {
  id: 'dark_glass_card',
  name: 'Dark Glass Card',
  category: 'glass',
  description: 'Dark frosted glass with optional inner glow',
  params: [
    {
      id: 'cornerRadius',
      label: 'Corner Radius',
      type: 'number',
      min: 0,
      max: 64,
      step: 1,
      defaultValue: 24,
    },
    {
      id: 'cardTintColor',
      label: 'Tint Color',
      type: 'color',
      defaultValue: '#050b1a',
    },
    {
      id: 'tintOpacity',
      label: 'Tint Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.6,
    },
    {
      id: 'glassBlur',
      label: 'Glass Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 12,
    },
    {
      id: 'borderColor',
      label: 'Border Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'borderOpacity',
      label: 'Border Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.15,
    },
    {
      id: 'borderWidth',
      label: 'Border Width',
      type: 'number',
      min: 0,
      max: 4,
      step: 0.5,
      defaultValue: 1,
    },
    {
      id: 'innerGlow',
      label: 'Inner Glow',
      type: 'boolean',
      defaultValue: true,
    },
    {
      id: 'innerGlowColor',
      label: 'Inner Glow Color',
      type: 'color',
      defaultValue: '#4a90e2',
    },
    {
      id: 'innerGlowIntensity',
      label: 'Inner Glow Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.3,
    },
    {
      id: 'shadowOffsetY',
      label: 'Shadow Offset Y',
      type: 'number',
      min: -20,
      max: 20,
      step: 1,
      defaultValue: 10,
    },
    {
      id: 'shadowBlur',
      label: 'Shadow Blur',
      type: 'number',
      min: 0,
      max: 40,
      step: 1,
      defaultValue: 25,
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

    const blurId = generateId('blur');
    const shadowId = generateId('shadow');
    const glowGradId = generateId('glow');
    const clipId = generateId('clip');

    const cardPath = createRoundedRectPath(x, y, cardWidth, cardHeight, rx);

    const defs = `
      ${createBlurFilter(blurId, params.glassBlur)}
      ${createDropShadowFilter(shadowId, 0, params.shadowOffsetY, params.shadowBlur, '#000000', 0.4)}
      ${createLinearGradient(glowGradId, 180, [
        { offset: 0, color: params.innerGlowColor, opacity: 0 },
        { offset: 0.5, color: params.innerGlowColor, opacity: params.innerGlowIntensity },
        { offset: 1, color: params.innerGlowColor, opacity: 0 },
      ])}
      <clipPath id="${clipId}">
        <path d="${cardPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Shadow -->
      <path d="${cardPath}" fill="#000000" filter="url(#${shadowId})" />

      <!-- Background blur -->
      <rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="${rx}"
        fill="#000000" opacity="0.2" filter="url(#${blurId})" />

      <!-- Card base -->
      <path d="${cardPath}"
        fill="${params.cardTintColor}"
        opacity="${params.tintOpacity}" />

      <!-- Inner glow -->
      ${
        params.innerGlow
          ? `<rect x="${x}" y="${y}" width="${cardWidth}" height="${cardHeight}" rx="${rx}"
          fill="url(#${glowGradId})" clip-path="url(#${clipId})" />`
          : ''
      }

      <!-- Border -->
      ${
        params.borderWidth > 0
          ? `<path d="${cardPath}"
          fill="none"
          stroke="${params.borderColor}"
          stroke-width="${params.borderWidth}"
          opacity="${params.borderOpacity}" />`
          : ''
      }
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const glassPillButton: EffectDefinition = {
  id: 'glass_pill_button',
  name: 'Glass Pill Button',
  category: 'glass',
  description: 'Glass pill button with strong highlight and subtle inner shadow',
  params: [
    {
      id: 'buttonWidth',
      label: 'Button Width',
      type: 'number',
      min: 100,
      max: 400,
      step: 10,
      defaultValue: 180,
    },
    {
      id: 'buttonHeight',
      label: 'Button Height',
      type: 'number',
      min: 40,
      max: 100,
      step: 5,
      defaultValue: 56,
    },
    {
      id: 'tintColor',
      label: 'Tint Color',
      type: 'color',
      defaultValue: '#ffffff',
    },
    {
      id: 'tintOpacity',
      label: 'Tint Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.25,
    },
    {
      id: 'highlightIntensity',
      label: 'Highlight Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.8,
    },
    {
      id: 'borderWidth',
      label: 'Border Width',
      type: 'number',
      min: 0,
      max: 3,
      step: 0.5,
      defaultValue: 1.5,
    },
    {
      id: 'borderOpacity',
      label: 'Border Opacity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.4,
    },
    {
      id: 'shadowIntensity',
      label: 'Shadow Intensity',
      type: 'number',
      min: 0,
      max: 1,
      step: 0.01,
      defaultValue: 0.15,
    },
  ],
  render: (params, _options) => {
    const width = 800;
    const height = 600;

    const btnWidth = params.buttonWidth;
    const btnHeight = params.buttonHeight;
    const rx = btnHeight / 2;

    const x = (width - btnWidth) / 2;
    const y = (height - btnHeight) / 2;

    const highlightGradId = generateId('highlight');
    const shadowGradId = generateId('shadow');
    const clipId = generateId('clip');

    const btnPath = createRoundedRectPath(x, y, btnWidth, btnHeight, rx);

    const defs = `
      ${createLinearGradient(highlightGradId, 180, [
        { offset: 0, color: '#ffffff', opacity: params.highlightIntensity },
        { offset: 0.3, color: '#ffffff', opacity: params.highlightIntensity * 0.3 },
        { offset: 1, color: '#ffffff', opacity: 0 },
      ])}
      ${createLinearGradient(shadowGradId, 0, [
        { offset: 0, color: '#000000', opacity: 0 },
        { offset: 0.7, color: '#000000', opacity: 0 },
        { offset: 1, color: '#000000', opacity: params.shadowIntensity },
      ])}
      <clipPath id="${clipId}">
        <path d="${btnPath}" />
      </clipPath>
    `;

    const content = `
      <!-- Button base -->
      <path d="${btnPath}"
        fill="${params.tintColor}"
        opacity="${params.tintOpacity}" />

      <!-- Top highlight -->
      <rect x="${x}" y="${y}" width="${btnWidth}" height="${btnHeight * 0.5}" rx="${rx}"
        fill="url(#${highlightGradId})" clip-path="url(#${clipId})" />

      <!-- Bottom shadow -->
      <rect x="${x}" y="${y}" width="${btnWidth}" height="${btnHeight}" rx="${rx}"
        fill="url(#${shadowGradId})" clip-path="url(#${clipId})" />

      <!-- Border -->
      ${
        params.borderWidth > 0
          ? `<path d="${btnPath}"
          fill="none"
          stroke="#ffffff"
          stroke-width="${params.borderWidth}"
          opacity="${params.borderOpacity}" />`
          : ''
      }
    `;

    return { svg: wrapSVG(content, width, height, defs) };
  },
};

export const glassEffects = [brightGlassCard, darkGlassCard, glassPillButton];

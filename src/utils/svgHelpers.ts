/**
 * SVG generation helper utilities
 * All functions create Illustrator-friendly vector elements
 */

export interface Point {
  x: number;
  y: number;
}

/**
 * Generate a unique ID for SVG elements
 */
export const generateId = (prefix: string = 'id'): string => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Create a rounded rectangle path
 */
export const createRoundedRectPath = (
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): string => {
  const r = Math.min(radius, width / 2, height / 2);
  return `
    M ${x + r} ${y}
    L ${x + width - r} ${y}
    Q ${x + width} ${y} ${x + width} ${y + r}
    L ${x + width} ${y + height - r}
    Q ${x + width} ${y + height} ${x + width - r} ${y + height}
    L ${x + r} ${y + height}
    Q ${x} ${y + height} ${x} ${y + height - r}
    L ${x} ${y + r}
    Q ${x} ${y} ${x + r} ${y}
    Z
  `.trim();
};

/**
 * Convert hex color to RGB object
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Generate random points for organic blob shapes
 */
export const generateBlobPoints = (
  centerX: number,
  centerY: number,
  radius: number,
  points: number,
  randomness: number = 0.3
): Point[] => {
  const pts: Point[] = [];
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const r = radius * (1 + (Math.random() - 0.5) * randomness);
    pts.push({
      x: centerX + Math.cos(angle) * r,
      y: centerY + Math.sin(angle) * r,
    });
  }
  return pts;
};

/**
 * Create a smooth path through points using quadratic bezier curves
 */
export const pointsToSmoothPath = (points: Point[], closed: boolean = true): string => {
  if (points.length < 2) return '';

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    const midX = (current.x + next.x) / 2;
    const midY = (current.y + next.y) / 2;

    path += ` Q ${current.x} ${current.y} ${midX} ${midY}`;
  }

  if (closed && points.length > 2) {
    const last = points[points.length - 1];
    const first = points[0];
    const midX = (last.x + first.x) / 2;
    const midY = (last.y + first.y) / 2;

    path += ` Q ${last.x} ${last.y} ${midX} ${midY}`;
    path += ` Q ${first.x} ${first.y} ${points[0].x} ${points[0].y}`;
    path += ' Z';
  } else {
    path += ` L ${points[points.length - 1].x} ${points[points.length - 1].y}`;
  }

  return path;
};

/**
 * Create vector noise pattern (tiny circles)
 */
export const createVectorNoise = (
  width: number,
  height: number,
  density: number,
  dotSize: number,
  opacity: number = 0.1
): string => {
  const numDots = Math.floor(width * height * density / 10000);
  let circles = '';

  for (let i = 0; i < numDots; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = dotSize * (0.5 + Math.random() * 0.5);
    circles += `<circle cx="${x}" cy="${y}" r="${r}" opacity="${opacity}" />`;
  }

  return circles;
};

/**
 * Create paper grain texture (thin lines)
 */
export const createPaperGrain = (
  width: number,
  height: number,
  density: number,
  thickness: number,
  angle: number,
  opacity: number = 0.05
): string => {
  const numLines = Math.floor(density * 100);
  let lines = '';

  const angleRad = (angle * Math.PI) / 180;
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);

  for (let i = 0; i < numLines; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const length = 5 + Math.random() * 20;

    const x1 = x - cos * length / 2;
    const y1 = y - sin * length / 2;
    const x2 = x + cos * length / 2;
    const y2 = y + sin * length / 2;

    const lineOpacity = opacity * (0.7 + Math.random() * 0.3);

    lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"
      stroke="#000" stroke-width="${thickness}"
      opacity="${lineOpacity}" stroke-linecap="round" />`;
  }

  return lines;
};

/**
 * Create a linear gradient definition
 */
export const createLinearGradient = (
  id: string,
  angle: number,
  stops: Array<{ offset: number; color: string; opacity?: number }>
): string => {
  // Convert angle to gradient coordinates
  const angleRad = (angle - 90) * (Math.PI / 180);
  const x1 = 50 + 50 * Math.cos(angleRad);
  const y1 = 50 + 50 * Math.sin(angleRad);
  const x2 = 50 - 50 * Math.cos(angleRad);
  const y2 = 50 - 50 * Math.sin(angleRad);

  const stopElements = stops
    .map(
      (stop) =>
        `<stop offset="${stop.offset * 100}%" stop-color="${stop.color}" ${
          stop.opacity !== undefined ? `stop-opacity="${stop.opacity}"` : ''
        } />`
    )
    .join('');

  return `
    <linearGradient id="${id}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">
      ${stopElements}
    </linearGradient>
  `;
};

/**
 * Create a radial gradient definition
 */
export const createRadialGradient = (
  id: string,
  stops: Array<{ offset: number; color: string; opacity?: number }>,
  cx: number = 50,
  cy: number = 50
): string => {
  const stopElements = stops
    .map(
      (stop) =>
        `<stop offset="${stop.offset * 100}%" stop-color="${stop.color}" ${
          stop.opacity !== undefined ? `stop-opacity="${stop.opacity}"` : ''
        } />`
    )
    .join('');

  return `
    <radialGradient id="${id}" cx="${cx}%" cy="${cy}%">
      ${stopElements}
    </radialGradient>
  `;
};

/**
 * Create a blur filter
 */
export const createBlurFilter = (id: string, blur: number): string => {
  return `
    <filter id="${id}">
      <feGaussianBlur stdDeviation="${blur}" />
    </filter>
  `;
};

/**
 * Create a drop shadow filter
 */
export const createDropShadowFilter = (
  id: string,
  offsetX: number,
  offsetY: number,
  blur: number,
  color: string,
  opacity: number
): string => {
  return `
    <filter id="${id}">
      <feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" />
      <feOffset dx="${offsetX}" dy="${offsetY}" result="offsetblur" />
      <feFlood flood-color="${color}" flood-opacity="${opacity}" />
      <feComposite in2="offsetblur" operator="in" />
      <feMerge>
        <feMergeNode />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  `;
};

/**
 * Wrap SVG content in a complete SVG element
 */
export const wrapSVG = (
  content: string,
  width: number = 800,
  height: number = 600,
  defs: string = ''
): string => {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  ${defs ? `<defs>${defs}</defs>` : ''}
  ${content}
</svg>`;
};

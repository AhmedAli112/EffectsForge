export type EffectCategory =
  | 'glass'
  | 'shadows'
  | 'glow'
  | 'noise'
  | 'gradients'
  | 'inset'
  | 'motion'
  | 'blobs'
  | 'stroke';

export type EffectParamType = 'number' | 'color' | 'select' | 'boolean';

export type ShapeType = 'card' | 'pill' | 'circle' | 'text';

export interface SelectOption {
  value: string;
  label: string;
}

export interface EffectParamDef {
  id: string;
  label: string;
  type: EffectParamType;
  min?: number;
  max?: number;
  step?: number;
  defaultValue: any;
  options?: SelectOption[];
}

export interface EffectRenderResult {
  svg: string; // full <svg>...</svg> markup, Illustrator-friendly
}

export interface EffectRenderOptions {
  shapeType: ShapeType;
  width?: number;
  height?: number;
}

export interface EffectDefinition {
  id: string;
  name: string;
  category: EffectCategory;
  description: string;
  params: EffectParamDef[];
  render: (params: Record<string, any>, options: EffectRenderOptions) => EffectRenderResult;
}

export interface CategoryInfo {
  id: EffectCategory;
  name: string;
  description: string;
}

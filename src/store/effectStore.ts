import { create } from 'zustand';
import type { EffectDefinition, ShapeType } from '../types/effects';

interface EffectState {
  // Current selection
  selectedEffect: EffectDefinition | null;
  shapeType: ShapeType;
  backgroundColor: string;
  showGrid: boolean;

  // Current parameters (key-value pairs based on selected effect's params)
  currentParams: Record<string, any>;

  // Actions
  selectEffect: (effect: EffectDefinition) => void;
  setShapeType: (shapeType: ShapeType) => void;
  setBackgroundColor: (color: string) => void;
  toggleGrid: () => void;
  setParam: (paramId: string, value: any) => void;
  resetParams: () => void;
  setAllParams: (params: Record<string, any>) => void;
}

export const useEffectStore = create<EffectState>((set, get) => ({
  selectedEffect: null,
  shapeType: 'card',
  backgroundColor: '#f0f0f0',
  showGrid: false,
  currentParams: {},

  selectEffect: (effect) => {
    // Initialize params with defaults
    const defaultParams: Record<string, any> = {};
    effect.params.forEach(param => {
      defaultParams[param.id] = param.defaultValue;
    });

    set({
      selectedEffect: effect,
      currentParams: defaultParams,
    });
  },

  setShapeType: (shapeType) => set({ shapeType }),

  setBackgroundColor: (color) => set({ backgroundColor: color }),

  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),

  setParam: (paramId, value) =>
    set((state) => ({
      currentParams: {
        ...state.currentParams,
        [paramId]: value,
      },
    })),

  resetParams: () => {
    const { selectedEffect } = get();
    if (!selectedEffect) return;

    const defaultParams: Record<string, any> = {};
    selectedEffect.params.forEach(param => {
      defaultParams[param.id] = param.defaultValue;
    });

    set({ currentParams: defaultParams });
  },

  setAllParams: (params) => set({ currentParams: params }),
}));

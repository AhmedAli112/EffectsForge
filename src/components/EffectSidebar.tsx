import React, { useState } from 'react';
import { categories, getEffectsByCategory } from '../effects';
import { useEffectStore } from '../store/effectStore';
import type { EffectCategory } from '../types/effects';

const EffectSidebar: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<EffectCategory | null>('glass');
  const { selectedEffect, selectEffect } = useEffectStore();

  const toggleCategory = (categoryId: EffectCategory) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">EffectsForge</h1>
        <p className="text-sm text-gray-600 mt-1">
          Create modern SVG effects for Adobe Illustrator
        </p>
      </div>

      <div className="space-y-2">
        {categories.map((category) => {
          const effects = getEffectsByCategory(category.id);
          const isExpanded = expandedCategory === category.id;

          return (
            <div key={category.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 text-left flex items-center justify-between transition-colors"
              >
                <div>
                  <div className="font-semibold text-gray-900">{category.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{category.description}</div>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    isExpanded ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              {isExpanded && (
                <div className="bg-white">
                  {effects.map((effect) => (
                    <button
                      key={effect.id}
                      onClick={() => selectEffect(effect)}
                      className={`w-full px-4 py-2.5 text-left hover:bg-blue-50 transition-colors border-t border-gray-100 ${
                        selectedEffect?.id === effect.id
                          ? 'bg-blue-100 text-blue-900'
                          : 'text-gray-700'
                      }`}
                    >
                      <div className="font-medium text-sm">{effect.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{effect.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EffectSidebar;

import React, { useMemo } from 'react';
import { useEffectStore } from '../store/effectStore';

const EffectPreview: React.FC = () => {
  const {
    selectedEffect,
    shapeType,
    backgroundColor,
    showGrid,
    currentParams,
    setShapeType,
    setBackgroundColor,
    toggleGrid,
  } = useEffectStore();

  const svgContent = useMemo(() => {
    if (!selectedEffect) return null;

    try {
      const result = selectedEffect.render(currentParams, { shapeType });
      return result.svg;
    } catch (error) {
      console.error('Error rendering effect:', error);
      return null;
    }
  }, [selectedEffect, currentParams, shapeType]);

  return (
    <div className="h-full flex flex-col">
      {/* Top Bar with Controls */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {selectedEffect ? selectedEffect.name : 'Select an Effect'}
            </h2>
            <p className="text-sm text-gray-600 mt-0.5">
              {selectedEffect ? selectedEffect.description : 'Choose an effect from the sidebar'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Shape Type Selector */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Shape:</label>
              <select
                value={shapeType}
                onChange={(e) => setShapeType(e.target.value as any)}
                className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="card">Card</option>
                <option value="pill">Pill</option>
                <option value="circle">Circle</option>
              </select>
            </div>

            {/* Background Color Picker */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Background:</label>
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-10 h-8 rounded cursor-pointer border border-gray-300"
              />
            </div>

            {/* Grid Toggle */}
            <button
              onClick={toggleGrid}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                showGrid
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Preview Canvas */}
      <div
        className="flex-1 flex items-center justify-center p-8 relative"
        style={{
          backgroundColor: backgroundColor,
          backgroundImage: showGrid
            ? `linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
               linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)`
            : 'none',
          backgroundSize: showGrid ? '20px 20px' : 'auto',
        }}
      >
        {selectedEffect && svgContent ? (
          <div
            className="shadow-2xl rounded-lg overflow-hidden bg-white"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        ) : (
          <div className="text-center text-gray-500">
            <svg
              className="mx-auto h-16 w-16 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              />
            </svg>
            <p className="text-lg font-medium">No effect selected</p>
            <p className="text-sm mt-1">Choose an effect from the sidebar to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EffectPreview;

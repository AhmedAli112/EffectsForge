import { useState } from 'react';
import { useEffectStore } from '../store/effectStore';
import type { EffectParamDef } from '../types/effects';

const EffectControls: React.FC = () => {
  const { selectedEffect, currentParams, setParam, resetParams } = useEffectStore();
  const [copiedSvg, setCopiedSvg] = useState(false);

  const handleCopySVG = async () => {
    if (!selectedEffect) return;

    const result = selectedEffect.render(currentParams, {
      shapeType: useEffectStore.getState().shapeType,
    });

    try {
      await navigator.clipboard.writeText(result.svg);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 2000);
    } catch (error) {
      console.error('Failed to copy SVG:', error);
    }
  };

  const handleDownloadSVG = () => {
    if (!selectedEffect) return;

    const result = selectedEffect.render(currentParams, {
      shapeType: useEffectStore.getState().shapeType,
    });

    const blob = new Blob([result.svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `effect-${selectedEffect.id}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderControl = (param: EffectParamDef) => {
    const value = currentParams[param.id] ?? param.defaultValue;

    switch (param.type) {
      case 'number':
        return (
          <div key={param.id} className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-gray-700">{param.label}</label>
              <span className="text-sm text-gray-500">{value}</span>
            </div>
            <input
              type="range"
              min={param.min ?? 0}
              max={param.max ?? 100}
              step={param.step ?? 1}
              value={value}
              onChange={(e) => setParam(param.id, parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        );

      case 'color':
        return (
          <div key={param.id} className="mb-4">
            <label className="text-sm font-medium text-gray-700 block mb-2">{param.label}</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={value}
                onChange={(e) => setParam(param.id, e.target.value)}
                className="w-12 h-10 rounded cursor-pointer border border-gray-300"
              />
              <input
                type="text"
                value={value}
                onChange={(e) => setParam(param.id, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'boolean':
        return (
          <div key={param.id} className="mb-4 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700">{param.label}</label>
            <button
              onClick={() => setParam(param.id, !value)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                value ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  value ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        );

      case 'select':
        return (
          <div key={param.id} className="mb-4">
            <label className="text-sm font-medium text-gray-700 block mb-2">{param.label}</label>
            <select
              value={value}
              onChange={(e) => setParam(param.id, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {param.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );

      default:
        return null;
    }
  };

  if (!selectedEffect) {
    return (
      <div className="p-6 text-center text-gray-500">
        <p>Select an effect to adjust parameters</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Parameters</h3>
        <p className="text-sm text-gray-600">Adjust the effect settings</p>
      </div>

      <div className="space-y-1">
        {selectedEffect.params.map((param) => renderControl(param))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
        <button
          onClick={resetParams}
          className="w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-900 rounded-md transition-colors text-sm font-medium"
        >
          Reset to Default
        </button>

        <button
          onClick={handleCopySVG}
          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors text-sm font-medium"
        >
          {copiedSvg ? 'Copied!' : 'Copy SVG'}
        </button>

        <button
          onClick={handleDownloadSVG}
          className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors text-sm font-medium"
        >
          Download SVG
        </button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-xs text-blue-900">
          <strong>Adobe Illustrator Ready:</strong> All exported SVGs use pure vector elements and are fully editable in Illustrator.
        </p>
      </div>
    </div>
  );
};

export default EffectControls;

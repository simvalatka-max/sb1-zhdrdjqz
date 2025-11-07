import React from 'react';
import { Ruler, CornerDownRight, Paintbrush, Zap } from 'lucide-react';
import { BendingParameters, PaintingParameters, WeldingParameters, PaintColor } from '../types/calculator';
import { PaintColorSelector } from './PaintColorSelector';

interface DimensionInputsProps {
  dimensions: {
    length: number;
    width: number;
    thickness: number;
    materialLength: number;
    materialWidth: number;
    holes: number;
    holesSmall: number;
    holesLarge: number;
    complexity: 'basic' | 'moderate';
  };
  bendingParameters: BendingParameters;
  paintingParameters: PaintingParameters;
  weldingParameters: WeldingParameters;
  paintColors: PaintColor[];
  selectedProcessId: string;
  onUpdate: (key: 'length' | 'width' | 'thickness' | 'materialLength' | 'materialWidth' | 'holes' | 'holesSmall' | 'holesLarge' | 'complexity', value: number | string) => void;
  onUpdateBending: (key: keyof BendingParameters, value: number) => void;
  onUpdatePainting: (key: keyof PaintingParameters, value: number | string) => void;
  onUpdateWelding: (key: keyof WeldingParameters, value: number) => void;
}

export const DimensionInputs: React.FC<DimensionInputsProps> = ({
  dimensions,
  bendingParameters,
  paintingParameters,
  weldingParameters,
  paintColors,
  selectedProcessId,
  onUpdate,
 onUpdateBending,
  onUpdatePainting,
  onUpdateWelding
}) => {
  // Function to evaluate mathematical expressions
  const evaluateExpression = (expression: string): number => {
    try {
      if (!expression || expression.trim() === '') return 0;
      // Remove any non-numeric characters except +, -, *, /, ., (, )
      const sanitized = expression.replace(/[^0-9+\-*/.() ]/g, '');
      if (!sanitized) return 0;
      
      // Use Function constructor to safely evaluate the expression
      const result = new Function('return ' + sanitized)();
      return isNaN(result) ? 0 : Number(result);
    } catch {
      return 0;
    }
  };

  const handleInputBlur = (key: 'length' | 'width' | 'thickness' | 'holes' | 'holesSmall' | 'holesLarge', value: string) => {
    if (value.includes('+') || value.includes('-') || value.includes('*') || value.includes('/') || value.includes('(')) {
      const numValue = evaluateExpression(value);
      onUpdate(key, numValue);
    }
  };

  const handleBendingInputBlur = (key: keyof BendingParameters, value: string) => {
    if (value.includes('+') || value.includes('-') || value.includes('*') || value.includes('/') || value.includes('(')) {
      const numValue = Math.round(evaluateExpression(value));
      onUpdateBending(key, numValue);
    }
  };

  const handleWeldingInputBlur = (key: keyof WeldingParameters, value: string) => {
    if (value.includes('+') || value.includes('-') || value.includes('*') || value.includes('/') || value.includes('(')) {
      const numValue = Math.round(evaluateExpression(value));
      onUpdateWelding(key, numValue);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2 mb-3">
        <Ruler className="w-5 h-5 text-blue-600" />
        <h3 className="text-base font-semibold text-gray-800">Gabaritai</h3>
      </div>
      
      {/* Complexity Selection - Only for non-laser processes */}
      {selectedProcessId !== 'ensis-laser' && (
        <div className="space-y-2">
          <label className="block text-xs font-medium text-gray-700">Complexity</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdate('complexity', 'basic')}
              className={`p-2 rounded-lg border-2 transition-all duration-200 ${
                dimensions.complexity === 'basic'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="text-sm font-medium">Basic</div>
              </div>
            </button>
            
            <button
              type="button"
              onClick={() => onUpdate('complexity', 'moderate')}
              className={`p-2 rounded-lg border-2 transition-all duration-200 ${
                dimensions.complexity === 'moderate'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="text-center">
                <div className="text-sm font-medium">Moderate</div>
              </div>
            </button>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-700">Plotis (mm)</label>
          <div className="relative">
            <input
              type="text"
              value={dimensions.width || ''}
             onChange={(e) => onUpdate('width', e.target.value)}
             onBlur={(e) => handleInputBlur('width', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              placeholder="50"
              min="0"
              step="0.1"
            />
          </div>
        </div>
        
        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-700">Ilgis (mm)</label>
          <div className="relative">
            <input
             type="text"
              value={dimensions.length || ''}
             onChange={(e) => onUpdate('length', e.target.value)}
             onBlur={(e) => handleInputBlur('length', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              placeholder="100"
              min="0"
              step="0.1"
            />
          </div>
        </div>
      </div>
        
      {/* Thickness input - only for laser cutting */}
      {selectedProcessId === 'ensis-laser' && (
        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-700">Storis (mm)</label>
          <div className="relative">
            <input
             type="text"
              value={dimensions.thickness || ''}
             onChange={(e) => onUpdate('thickness', e.target.value)}
             onBlur={(e) => handleInputBlur('thickness', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
              placeholder="1"
              min="0"
              step="0.1"
            />
          </div>
        </div>
      )}
        
      <div className="space-y-1">
        <label className="block text-xs font-medium text-gray-700">Žaliavos gabaritai (mm)</label>
        <select
          value={dimensions.materialWidth === 0 || dimensions.materialLength === 0 ? "" : `${dimensions.materialWidth}x${dimensions.materialLength}`}
          onChange={(e) => {
            if (e.target.value) {
              const [width, length] = e.target.value.split('x').map(Number);
              onUpdate('materialWidth', width);
              onUpdate('materialLength', length);
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
        >
          <option value="">Pasirinkti</option>
          <option value="1250x2500">1250 x 2500</option>
          <option value="1250x3000">1250 x 3000</option>
          <option value="1250x4000">1250 x 4000</option>
          <option value="1500x3000">1500 x 3000</option>
          <option value="1500x4000">1500 x 4000</option>
          <option value="2000x4000">2000 x 4000</option>
        </select>
      </div>
      
      <div className="grid grid-cols-3 gap-2">
        {selectedProcessId === 'ensis-laser' ? (
          <>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">Kiaurymės 5-12mm</label>
              <div className="relative">
                <input
                 type="text"
                  value={dimensions.holesSmall || ''}
                 onChange={(e) => onUpdate('holesSmall', e.target.value)}
                 onBlur={(e) => handleInputBlur('holesSmall', e.target.value)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                  placeholder="0"
                  min="0"
                  step="1"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">Kiaurymės 13+mm</label>
              <div className="relative">
                <input
                 type="text"
                  value={dimensions.holesLarge || ''}
                 onChange={(e) => onUpdate('holesLarge', e.target.value)}
                 onBlur={(e) => handleInputBlur('holesLarge', e.target.value)}
                  className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                  placeholder="0"
                  min="0"
                  step="1"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Kiaurymės</label>
            <div className="relative">
              <input
                type="text"
                value={dimensions.holes || ''}
                onChange={(e) => onUpdate('holes', e.target.value)}
                onBlur={(e) => handleInputBlur('holes', e.target.value)}
                className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                placeholder="0"
                min="0"
                step="1"
              />
            </div>
          </div>
        )}
        
        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-700">Lenkimų skaičius</label>
          <input
           type="text"
            value={bendingParameters.numberOfBendings || ''}
           onChange={(e) => onUpdateBending('numberOfBendings', e.target.value)}
           onBlur={(e) => handleBendingInputBlur('numberOfBendings', e.target.value)}
            className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
            placeholder="0"
            min="0"
            step="1"
          />
        </div>
      </div>
      
      {/* Welding Pins - Only for punching */}
      {selectedProcessId !== 'ensis-laser' && (
        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-700">Smeigės</label>
          <input
            type="text"
            value={weldingParameters.numberOfPins}
            onChange={(e) => onUpdateWelding('numberOfPins', e.target.value)}
            onBlur={(e) => handleWeldingInputBlur('numberOfPins', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
            placeholder="0"
            min="0"
            step="1"
          />
        </div>
      )}
      
      {/* Painting Parameters */}
      <div className="space-y-2 pt-2 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <Paintbrush className="w-4 h-4 text-orange-600" />
          <label className="block text-xs font-medium text-gray-700">Dažymas</label>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-600">Pusės</label>
            <select
              value={paintingParameters.sides}
             onChange={(e) => onUpdatePainting('sides', e.target.value)}
              className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-xs"
            >
              <option value="both">Abi pusės</option>
              <option value="one">Viena pusė</option>
            </select>
          </div>
        </div>
        
        <PaintColorSelector
          paintColors={paintColors}
          selectedColorId={paintingParameters.selectedColorId}
         onSelectColor={(colorId) => onUpdatePainting('selectedColorId', colorId || '')}
        />
      </div>
    </div>
  );
};
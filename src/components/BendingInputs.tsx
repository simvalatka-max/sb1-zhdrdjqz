import React from 'react';
import { CornerDownRight } from 'lucide-react';
import { BendingParameters } from '../types/calculator';

interface BendingInputsProps {
  bendingParameters: BendingParameters;
  onUpdate: (key: keyof BendingParameters, value: number) => void;
}

export const BendingInputs: React.FC<BendingInputsProps> = ({
  bendingParameters,
  onUpdate
}) => {
  const handleInputChange = (key: keyof BendingParameters, value: string) => {
    const numValue = parseInt(value) || 0;
    onUpdate(key, numValue);
  };

  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-gray-700">Lenkimų skaičius</label>
      <input
        type="number"
        value={bendingParameters.numberOfBendings || ''}
        onChange={(e) => handleInputChange('numberOfBendings', e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
        placeholder="0"
        min="0"
        step="1"
      />
    </div>
    {/* HAAS checkmark section */}
    <div className="mt-4 pt-2 border-t border-gray-200">
      <label className="flex items-center gap-2 text-xs front-medium text-gray-700">
        <input
        type="Checkbox"
        checked={(bendingParameters as any).haasEnabled || false}
        onChange={(e) => onUpdate('numberOfBendings', bendingParameters.numberOfBendings)}
        onClick={(e: any) => (bendingParameters as any).haasEnabled = e.targer.checked}
        />
        HAAS
        </label>

        {(bendingParameters as any).haasEnabled && (
          <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-200">
            <input
            placeholder="Groove lenght (mm)"
            type="number"
            className="w-full px-2 py-1 text-xs border rounded"
            onChange={(e) => ((bendingParameters as any).haasGrooveLenght = +e.target.value)}
            />
           <input
        placeholder="Groove width (mm)"
        type="number"
        className="w-full px-2 py-1 text-xs border rounded"
        onChange={(e) => ((bendingParameters as any).haasGrooveWidth = +e.target.value)}
      /> 
      <input
        placeholder="Total groove width (mm)"
        type="number"
        className="w-full px-2 py-1 text-xs border rounded"
        onChange={(e) => ((bendingParameters as any).haasTotalWidth = +e.target.value)}
      />
    </div>
  )}
</div>
  );
};
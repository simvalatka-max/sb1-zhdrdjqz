import React from 'react';
import { Material } from '../types/calculator';
import { CheckCircle } from 'lucide-react';

interface MaterialSelectorProps {
  materials: Material[];
  selectedMaterial: Material;
  selectedProcessId: string;
  onSelect: (material: Material) => void;
}

export const MaterialSelector: React.FC<MaterialSelectorProps> = ({
  materials,
  selectedMaterial,
  selectedProcessId,
  onSelect
}) => {
  // Filter materials based on selected process
  const availableMaterials = selectedProcessId === 'ensis-laser' 
    ? materials.filter(material => material.id !== 'zinc') // Remove zinc for laser
    : materials.filter(material => material.id !== 'steel'); // Remove steel for punching

  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-gray-800">Žaliava</h3>
      <div className="grid grid-cols-1 gap-2">
        {availableMaterials.map((material) => (
          <button
            key={material.id}
            onClick={() => onSelect(material)}
            className={`relative p-3 rounded-lg border-2 transition-all duration-200 ${
              selectedMaterial.id === material.id
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
            }`}
          >
            <div className={`w-full h-1.5 rounded-full bg-gradient-to-r ${material.color} mb-2`} />
            <div className="text-left">
              <h4 className="text-sm font-semibold text-gray-800 mb-1">{material.name}</h4>
              <p className="text-xs text-gray-600">{material.density.toLocaleString()} kg/m³</p>
            </div>
            {selectedMaterial.id === material.id && (
              <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-blue-500" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
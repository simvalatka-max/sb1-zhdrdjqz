import React from 'react';
import { CalculationResult } from '../types/calculator';
import { Clock, Weight, Box, Circle, Target, Zap, Activity, TrendingUp, Grid3x3 as Grid3X3, Settings, PieChart, CornerDownRight, Paintbrush, DollarSign } from 'lucide-react';

interface ResultsDisplayProps {
  calculation: CalculationResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ calculation }) => {
  const formatTime = (minutes: number): string => {
    return `${minutes.toFixed(2)} min`;
  };

  const formatWeight = (kg: number): string => {
    return `${kg.toFixed(3)} kg`;
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'basic': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getComplexityLabel = (complexity: string) => {
    switch (complexity) {
      case 'basic': return 'Basic Geometry';
      case 'moderate': return 'Moderate Complexity';
      default: return complexity;
    }
  };

  return (
    <div className="space-y-4">
      {/* Production Times */}
      <div className="space-y-3">
        {/* Punching/Cutting Time */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium mb-1">
                {calculation.process.id === 'ensis-laser' ? 'Lazeris' : 'Štampas'}
              </h3>
              <div className="flex items-center space-x-4 text-sm opacity-90">
                <span>Prep: {formatTime(calculation.breakdown.preparationTimeComponent + calculation.breakdown.toolSelectionTime)}</span>
                <span>Gamyba: {formatTime(calculation.estimatedTime - (calculation.breakdown.preparationTimeComponent + calculation.breakdown.toolSelectionTime))}</span>
                <span>DC: {calculation.process.id === 'ensis-laser' ? '205' : '209'}</span>
              </div>
            </div>
            <div className="bg-white/20 p-3 rounded-full">
              {calculation.process.id === 'ensis-laser' ? <Zap className="w-6 h-6" /> : <Target className="w-6 h-6" />}
            </div>
          </div>
        </div>
        
        {/* Bending Time */}
        {calculation.bendingTime > 0 && (
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">Lenkimas</h3>
                <div className="flex items-center space-x-4 text-sm opacity-90">
                  <span>Prep: {formatTime(2)}</span>
                  <span>Gamyba: {formatTime(calculation.bendingTime)}</span>
                  <span>DC: 204</span>
                </div>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <CornerDownRight className="w-6 h-6" />
              </div>
            </div>
          </div>
        )}
        
        {/* R2 Processing Time */}
        {calculation.r2ProcessingTime > 0 && (
          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">R2 apdirbimas</h3>
                <div className="flex items-center space-x-4 text-sm opacity-90">
                  <span>Prep: {formatTime(0.3)}</span>
                  <span>Gamyba: {formatTime(Math.max(2, calculation.r2ProcessingTime - 0.3))}</span>
                  <span>DC: 208</span>
                </div>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <Settings className="w-6 h-6" />
              </div>
            </div>
          </div>
        )}
        
        {/* Welding Time */}
        {calculation.weldingTime > 0 && (
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">Kontaktinis suvirinimas</h3>
                <div className="flex items-center space-x-4 text-sm opacity-90">
                  <span>Prep: {formatTime(0.3)}</span>
                  <span>Gamyba: {formatTime(calculation.weldingParameters.numberOfPins * 0.5)}</span>
                  <span>DC: 207</span>
                </div>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <Zap className="w-6 h-6" />
              </div>
            </div>
          </div>
        )}
        
        {/* Painting Cost */}
        {calculation.paintingCost > 0 && (
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium mb-1">Dažymas</h3>
                <div className="flex items-center space-x-4 text-sm opacity-90">
                  <span>Kaina: €{calculation.paintingCost.toFixed(2)}</span>
                  <span>Plotas: {((calculation.geometryDetails.baseArea / 1000000) * (calculation.paintingParameters.sides === 'both' ? 2 : 1)).toFixed(3)} m²</span>
                </div>
                <div className="flex items-center space-x-4 text-sm opacity-90 mt-1">
                  {(() => {
                    const selectedColor = calculation.paintColors?.find(color => color.id === calculation.paintingParameters.selectedColorId);
                    let centerId = 601; // Default aluminum painting
                    
                    if (selectedColor?.id === 'r180') centerId = 635;
                    else if (selectedColor?.id === 'r135') centerId = 631;
                    else if (selectedColor?.id === 'r61') centerId = 604;
                    else if (selectedColor?.id === 'r05') centerId = 608;
                    else if (calculation.material.id === 'zinc') centerId = 646;
                    
                    return (
                      <>
                        {selectedColor && <span>Spalva: {selectedColor.colorCode}</span>}
                        <span>DC: {centerId}</span>
                      </>
                    );
                  })()}
                </div>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <Paintbrush className="w-6 h-6" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Material Usage */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
          <PieChart className="w-4 h-4 mr-2 text-orange-600" />
          Žaliavos išeiga
        </h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
            <span className="text-xs text-gray-700">Detalės ant lapo</span>
            <span className="text-xs font-semibold text-gray-800">{calculation.geometryDetails.totalPartsOnSheet}</span>
          </div>
          
          <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
            <span className="text-xs text-gray-700">Išeiga per vienetą</span>
            <span className="text-xs font-semibold text-gray-800">{calculation.geometryDetails.materialUsage.usagePerPart.toFixed(3)}</span>
          </div>
        </div>
      </div>

      {/* Operation Centers */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
          <Settings className="w-4 h-4 mr-2 text-blue-600" />
          Operation Centers
        </h4>
        <div className="space-y-2">
          {calculation.operationCenters.map((op, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
              <span className="text-xs text-gray-700">{op.operation}</span>
              <span className="text-xs font-semibold text-blue-800 bg-blue-100 px-2 py-1 rounded">
                {op.center}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Weight */}
      <div className="bg-white rounded-lg border border-gray-200 p-3">
        <div className="flex items-center space-x-2 mb-2">
          <Weight className="w-4 h-4 text-gray-600" />
          <h4 className="text-xs font-semibold text-gray-800">Svoris</h4>
        </div>
        <p className="text-lg font-bold text-gray-900">{formatWeight(calculation.weight)}</p>
      </div>

      {/* Part Details */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h4 className="text-sm font-semibold text-gray-800 mb-3">Part Details</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded bg-gradient-to-r ${calculation.material.color}`} />
              <span className="text-xs text-gray-700">Material</span>
            </div>
            <span className="text-xs font-semibold text-gray-800">{calculation.material.name}</span>
          </div>

          <div className="flex items-center justify-between p-2 bg-purple-50 rounded-lg">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-purple-600" />
              <span className="text-xs text-gray-700">Complexity</span>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getComplexityColor(calculation.geometry.complexity)}`}>
              {getComplexityLabel(calculation.geometry.complexity)}
            </span>
          </div>

          {/* HAAS result (standalone, not nested) */}
{calculation.haasTime && calculation.haasTime > 0 && (
  <div className="flex items-center justify-between p-2 bg-blue-50 rounded-lg">
    <div className="flex items-center space-x-2">
      <Zap className="w-4 h-4 text-blue-600" />
      <span className="text-xs text-gray-700">HAAS</span>
    </div>
    <span className="text-xs font-semibold text-gray-800">
      {calculation.haasTime.toFixed(2)} min
    </span>
  </div>
)}

{/* Holes result */}
{calculation.geometryDetails.totalHoles > 0 && (
  <div className="flex items-center justify-between p-2 bg-indigo-50 rounded-lg">
    <div className="flex items-center space-x-2">
      <Circle className="w-4 h-4 text-indigo-600" />
      <span className="text-xs text-gray-700">Holes</span>
    </div>
    <span className="text-xs font-semibold text-gray-800">
      {calculation.geometryDetails.totalHoles}
    </span>
  </div>
)}

</div>
</div>
</div>
);
};
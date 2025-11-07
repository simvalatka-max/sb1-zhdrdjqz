import React from 'react';
import { Shape } from '../types/calculator';
import * as Icons from 'lucide-react';
import { CheckCircle } from 'lucide-react';

interface ShapeSelectorProps {
  shapes: Shape[];
  selectedShape: Shape;
  onSelect: (shape: Shape) => void;
}

export const ShapeSelector: React.FC<ShapeSelectorProps> = ({
  shapes,
  selectedShape,
  onSelect
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icons.Shapes className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-gray-800">Select Shape</h3>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {shapes.map((shape) => {
          const IconComponent = Icons[shape.icon as keyof typeof Icons] as React.ElementType;
          
          return (
            <button
              key={shape.id}
              onClick={() => onSelect(shape)}
              className={`relative p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                selectedShape.id === shape.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <div className={`p-3 rounded-lg ${
                  selectedShape.id === shape.id ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <IconComponent className={`w-6 h-6 ${
                    selectedShape.id === shape.id ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                </div>
                <span className="text-sm font-medium text-gray-800 text-center">
                  {shape.name}
                </span>
              </div>
              {selectedShape.id === shape.id && (
                <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-blue-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* Shape-specific dimension hints */}
      <div className="bg-blue-50 rounded-lg p-4 mt-4">
        <h4 className="font-medium text-blue-900 mb-2">Dimension Guide for {selectedShape.name}:</h4>
        <div className="text-sm text-blue-800">
          {selectedShape.id === 'rectangle' && (
            <p>Length = longer side, Width = shorter side</p>
          )}
          {selectedShape.id === 'circle' && (
            <p>Length = diameter (width is ignored)</p>
          )}
          {selectedShape.id === 'triangle' && (
            <p>Length = side length (width is ignored)</p>
          )}
          {selectedShape.id === 'hexagon' && (
            <p>Length = side length (width is ignored)</p>
          )}
          {selectedShape.id === 'l-shape' && (
            <p>Length = longer leg, Width = shorter leg dimension</p>
          )}
          {selectedShape.id === 'slot' && (
            <p>Length = outer length, Width = outer width (slot is auto-calculated)</p>
          )}
        </div>
      </div>
    </div>
  );
};
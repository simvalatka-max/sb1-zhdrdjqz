import React from 'react';
import { ProcessType } from '../types/calculator';
import * as Icons from 'lucide-react';
import { CheckCircle } from 'lucide-react';

interface ProcessSelectorProps {
  processTypes: ProcessType[];
  selectedProcess: ProcessType;
  onSelect: (process: ProcessType) => void;
}

export const ProcessSelector: React.FC<ProcessSelectorProps> = ({
  processTypes,
  selectedProcess,
  onSelect
}) => {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-gray-800">Process</h3>
      <div className="grid grid-cols-1 gap-2">
        {processTypes.map((process) => {
          const IconComponent = Icons[process.icon as keyof typeof Icons] as React.ElementType;
          
          return (
            <button
              key={process.id}
              onClick={() => onSelect(process)}
              className={`relative p-3 rounded-lg border-2 transition-all duration-200 ${
                selectedProcess.id === process.id
                  ? 'border-blue-500 bg-blue-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start space-x-2">
                <div className={`p-2 rounded-lg ${
                  selectedProcess.id === process.id ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <IconComponent className={`w-4 h-4 ${
                    selectedProcess.id === process.id ? 'text-blue-600' : 'text-gray-600'
                  }`} />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-sm font-semibold text-gray-800 mb-1">{process.name}</h4>
                  <p className="text-xs text-gray-600">{process.description}</p>
                </div>
              </div>
              {selectedProcess.id === process.id && (
                <CheckCircle className="absolute top-2 right-2 w-4 h-4 text-blue-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
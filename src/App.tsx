import React from 'react';
import { Calculator, Factory, Box } from 'lucide-react';
import { DimensionInputs } from './components/DimensionInputs';
import { MaterialSelector } from './components/MaterialSelector';
import { ProcessSelector } from './components/ProcessSelector';
import { GeometryInputComponent } from './components/GeometryInput';
import { NestingInputs } from './components/NestingInputs';
import { ResultsDisplay } from './components/ResultsDisplay';
import { useCalculator } from './hooks/useCalculator';

function App() {
  const {
    materials,
    processTypes,
    selectedMaterial,
    selectedProcess,
    dimensions,
    geometry,
    bendingParameters,
    weldingParameters,
    paintingParameters,
    paintColors,
    nestingParameters,
    calculation,
    setSelectedMaterial,
    setSelectedProcess,
    updateDimension,
    updateGeometry,
    updateBendingParameter,
    updatePaintingParameter,
    updateWeldingParameter,
    updateNestingParameter
  } = useCalculator();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 mb-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Factory className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Metal Production Calculator</h1>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-600">
              <Calculator className="w-5 h-5" />
              <span className="text-sm font-medium">Production Estimator</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Process Selection at Top */}
        <div className="mb-4">
          <div className="flex space-x-1">
            {processTypes.map((process) => (
              <button
                key={process.id}
                onClick={() => setSelectedProcess(process)}
                className={`px-4 py-2 rounded-t-lg border-b-2 transition-all duration-200 ${
                  selectedProcess.id === process.id
                    ? 'bg-white border-blue-500 text-blue-600 font-medium'
                    : 'bg-gray-100 border-transparent text-gray-600 hover:bg-gray-200'
                }`}
              >
                {process.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Inputs (3 columns) */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Dimensions */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
                <DimensionInputs
                  dimensions={dimensions}
                  bendingParameters={bendingParameters}
                  weldingParameters={weldingParameters}
                  paintingParameters={paintingParameters}
                  paintColors={paintColors}
                  selectedProcessId={selectedProcess.id}
                  onUpdate={updateDimension}
                  onUpdateBending={updateBendingParameter}
                  onUpdateWelding={updateWeldingParameter}
                  onUpdatePainting={updatePaintingParameter}
                />
              </div>

              {/* Material Selection */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3">
                <MaterialSelector
                  materials={materials}
                  selectedMaterial={selectedMaterial}
                  selectedProcessId={selectedProcess.id}
                  onSelect={setSelectedMaterial}
                />
              </div>
            </div>
          </div>

          {/* Right Column - Results (1 column) */}
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <ResultsDisplay calculation={calculation} />
            </div>
          </div>
        </div>

        {/* Future Import Features Section */}
        <div className="mt-16 mb-8">
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <div className="text-gray-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Box className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-medium mb-2">Import Features</h3>
              <p className="text-sm">Future import functionality will be added here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
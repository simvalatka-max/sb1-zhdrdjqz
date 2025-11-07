import { useState, useCallback, useMemo } from 'react';
import { Material, ProcessType, GeometryInput, CalculationResult, NestingParameters, BendingParameters, PaintingParameters, WeldingParameters, PaintColor } from '../types/calculator';
import { materials, processTypes } from '../data/materials';
import { paintColors } from '../data/paintColors';

export const useCalculator = () => {
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(materials[0]);
  const [selectedProcess, setSelectedProcess] = useState<ProcessType>(processTypes[0]);
  const [dimensions, setDimensions] = useState({
    length: 0, // mm (C4)
    width: 0,   // mm (B4)
    thickness: 1, // mm
    materialLength: 2500, // mm - material sheet length
    materialWidth: 1250, // mm - material sheet width
    holes: 0, // number of holes (D4)
    holesSmall: 0, // holes 5-12mm diameter (C2 in formula)
    holesLarge: 0, // holes 13+mm diameter (D2 in formula)
    complexity: 'basic' as 'basic' | 'moderate'
  });
  const [geometry, setGeometry] = useState<GeometryInput>({
    complexity: 'basic'
  });
  const [bendingParameters, setBendingParameters] = useState<BendingParameters>({
    numberOfBendings: 0
  });
  const [paintingParameters, setPaintingParameters] = useState<PaintingParameters>({
    selectedColorId: paintColors[0]?.id || null,
    sides: 'one'
  });
  const [weldingParameters, setWeldingParameters] = useState<WeldingParameters>({
    numberOfPins: 0
  });
  const [nestingParameters, setNestingParameters] = useState<NestingParameters>({
    sheetWidth: 1250, // mm (N4)
    sheetLength: 2500, // mm (O4)
    retractionX: 20, // mm (U4)
    retractionY: 4, // mm (V4)
    distanceBetweenPartsX: 0, // mm (W4)
    distanceBetweenPartsY: 0, // mm (X4)
  });

  const updateDimension = useCallback((key: keyof typeof dimensions, value: number | string) => {
    setDimensions(prev => {
      const newDimensions = {
        ...prev,
        [key]: typeof value === 'number' ? Math.max(0, value) : value
      };
      
      // Reset material dimensions to 0 when length or width changes
      if (key === 'length' || key === 'width') {
        newDimensions.materialLength = 0;
        newDimensions.materialWidth = 0;
      }
      
      // Update nesting parameters when material dimensions change
      if (key === 'materialLength') {
        setNestingParameters(prev => ({
          ...prev,
          sheetLength: typeof value === 'number' ? value : 0
        }));
      }
      if (key === 'materialWidth') {
        setNestingParameters(prev => ({
          ...prev,
          sheetWidth: typeof value === 'number' ? value : 0
        }));
      }
      
      return newDimensions;
    });
  }, []);

  const updateGeometry = useCallback((newGeometry: GeometryInput) => {
    setGeometry(newGeometry);
  }, []);

  const updateBendingParameter = useCallback((key: keyof BendingParameters, value: number) => {
    setBendingParameters(prev => ({
      ...prev,
      [key]: Math.max(0, value)
    }));
  }, []);

  const updatePaintingParameter = useCallback((key: keyof PaintingParameters, value: number | string) => {
    setPaintingParameters(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  const updateWeldingParameter = useCallback((key: keyof WeldingParameters, value: number) => {
    setWeldingParameters(prev => {
      console.log('Updating welding parameter:', key, 'with value:', value);
      return {
        ...prev,
        [key]: Math.max(0, value)
      };
    });
  }, []);

  const updateNestingParameter = useCallback((key: keyof NestingParameters, value: number) => {
    setNestingParameters(prev => ({
      ...prev,
      [key]: Math.max(0, value)
    }));
  }, []);

  const calculation = useMemo((): CalculationResult => {
    // Convert string values to numbers for calculations
    const length = typeof dimensions.length === 'string' ? parseFloat(dimensions.length) || 0 : dimensions.length;
    const width = typeof dimensions.width === 'string' ? parseFloat(dimensions.width) || 0 : dimensions.width;
    const thickness = typeof dimensions.thickness === 'string' ? parseFloat(dimensions.thickness) || 0 : dimensions.thickness;
    const materialLength = typeof dimensions.materialLength === 'string' ? parseFloat(dimensions.materialLength) || 0 : dimensions.materialLength;
    const materialWidth = typeof dimensions.materialWidth === 'string' ? parseFloat(dimensions.materialWidth) || 0 : dimensions.materialWidth;
    const holes = typeof dimensions.holes === 'string' ? parseInt(dimensions.holes) || 0 : dimensions.holes;
    const holesSmall = typeof dimensions.holesSmall === 'string' ? parseInt(dimensions.holesSmall) || 0 : dimensions.holesSmall;
    const holesLarge = typeof dimensions.holesLarge === 'string' ? parseInt(dimensions.holesLarge) || 0 : dimensions.holesLarge;
    const complexity = dimensions.complexity;
    
    const numberOfBendings = typeof bendingParameters.numberOfBendings === 'string' ? parseInt(bendingParameters.numberOfBendings) || 0 : bendingParameters.numberOfBendings;
    const numberOfPins = typeof weldingParameters.numberOfPins === 'string' ? parseInt(weldingParameters.numberOfPins) || 0 : weldingParameters.numberOfPins;
    
    const { selectedColorId, sides } = paintingParameters;
    const { sheetWidth, sheetLength, retractionX, retractionY, distanceBetweenPartsX, distanceBetweenPartsY } = nestingParameters;
    
    // Get selected paint color
    const selectedPaintColor = paintColors.find(color => color.id === selectedColorId);
    const costPerM2 = selectedPaintColor?.costPerM2 || 0;
    
    // Initialize complexity factor for all processes
    const complexityFactor = complexity === 'moderate' ? 1.3 : 1.0;
    
    let finalTimeMinutes: number;
    let P4: number, Q4: number, Y4: number;
    let AB4: number, AC4: number;
    let r2ProcessingTime = 0;
    
    if (selectedProcess.id === 'ensis-laser') {
      // Laser cutting formula: =(((((A2+B2)*2)+(C2*30)+(D2*50))*(thickness_factor))/1000))*1.05
      // A2 = Width, B2 = Length, C2 = Holes 5-12mm, D2 = Holes 13+mm, E2 = Thickness, F2 = Material
      
      // Get thickness factor based on thickness and material
      const getThicknessFactor = (thickness: number, materialId: string): number => {
        const materialCode = materialId === 'steel' ? 'PL' : 'AL';
        
        if (materialCode === 'PL') { // Steel
          if (thickness === 5) return 0.69;
          if (thickness === 6) return 0.82;
          if (thickness === 8) return 0.94;
          if (thickness === 10) return 1.35;
          if (thickness === 12) return 1.42;
          if (thickness === 15) return 1.67;
          if (thickness === 20) return 2.03;
        } else if (materialCode === 'AL') { // Aluminum
          if (thickness === 4) return 0.62;
          if (thickness === 5) return 0.76;
          if (thickness === 6) return 1.5;
          if (thickness === 8) return 1.68;
          if (thickness === 10) return 2.38;
          if (thickness === 12) return 2.4;
        }
        return 0; // Default if no match
      };
      
      const thicknessFactor = getThicknessFactor(thickness, selectedMaterial.id);
      
      // Calculate laser cutting time
      const perimeter = (width + length) * 2;
      const smallHoleTime = holesSmall * 30;
      const largeHoleTime = holesLarge * 50;
      
      finalTimeMinutes = (((perimeter + smallHoleTime + largeHoleTime) * thicknessFactor) / 1000) * 1.05;
      
      // HAAS groove proccesing calculation (delete if not working)
      let haasTime = 0;
      if (
        (geometry as any).haasEnabled &&
        (geometry as any).haasGrooveLenght &&
        (geometry as any).haasGrooveWidht &&
        (geometry as any).haasTotalWidth
      ) {
        const g = geometry as any;
        const grooveCount = g.haasTotalWidth / g.haasGrooveWidht;
        const totalGrooveMeters = (g.haasGrooveLenght / 1000) * grooveCount;
        haasTime = totalGrooveMeters * 2;
      }
      // Add R2 processing for steel in laser
      if (selectedMaterial.id === 'steel') {
        const partAreaM2 = (length * width) / 1000000; // Convert mm² to m²
        const productionTime = Math.max(2, partAreaM2 * 15); // Minimum 2 minutes production time
        r2ProcessingTime = 0.3 + productionTime; // 0.3 min prep + production time
      }
      
      // For laser, we still need nesting calculations for material usage
      P4 = Math.floor((sheetWidth - retractionX) / (width + retractionY)) * 
           Math.floor((sheetLength - retractionY) / (length + distanceBetweenPartsY));
      
      Q4 = Math.floor((sheetWidth - retractionX) / (length + distanceBetweenPartsY)) * 
           Math.floor((sheetLength - retractionY) / (width + distanceBetweenPartsX));
      
      Y4 = Math.max(P4, Q4);
      AB4 = 0;
      AC4 = 0;
    } else {
      // Punching machine calculations (existing logic)
      P4 = Math.floor((sheetWidth - retractionX) / (width + retractionY)) * 
           Math.floor((sheetLength - retractionY) / (length + distanceBetweenPartsY));
      
      Q4 = Math.floor((sheetWidth - retractionX) / (length + distanceBetweenPartsY)) * 
           Math.floor((sheetLength - retractionY) / (width + distanceBetweenPartsX));
      
      Y4 = Math.max(P4, Q4);
      
      const R4 = 50;
      const T4 = 140;
      const S4 = ((width + length) * 2) / R4 + holes;
      
      AB4 = 0.5 / Y4;
      AC4 = ((Y4 < 2 ? 30 : 60) / 60) / Y4;
      
      const baseProductionTime = (S4 / T4) + AB4 + AC4;
      const productionTimeMinutes = (((S4 / T4) + AB4 + AC4) * 1.25) * complexityFactor * selectedMaterial.machinabilityFactor;
      
      const productionTimeSeconds = productionTimeMinutes * 60;
      const roundedSeconds = Math.ceil(productionTimeSeconds);
      finalTimeMinutes = roundedSeconds / 60;
    }
    
    // Calculate basic properties
    const baseArea = length * width; // mm²
    const volume = (baseArea * thickness) / 1000; // cm³
    const volumeM3 = volume / 1000000; // convert cm³ to m³
    const weight = volumeM3 * selectedMaterial.density;
    
    // Calculate material usage
    const sheetArea = sheetLength * sheetWidth; // mm²
    
    // L4 and M4 calculations for material usage
    const L4 = sheetArea > 0 ? (baseArea * Y4) / sheetArea : 0; // Total area used by all parts on sheet
    const M4 = Y4 > 0 ? 1 / Y4 : 0; // Parts per sheet ratio
    
    // Material usage = MIN(L4:M4)
    const usagePerPart = Math.min(L4, M4);
    
    // Calculate bending time based on length and number of bendings
    const getBendingMultiplier = (length: number): number => {
      if (length <= 1000) return 0.15;
      if (length <= 2000) return 0.21;
      if (length <= 3000) return 0.30;
      if (length <= 4000) return 0.40;
      return 0.40; // Default for lengths > 4000mm
    };
    
    const bendingMultiplier = getBendingMultiplier(length);
    const bendingTime = numberOfBendings * bendingMultiplier;
    
    // Calculate painting cost
    const partAreaM2 = baseArea / 1000000; // convert mm² to m²
    const paintingMultiplier = sides === 'both' ? 2 : 1;
    
    // Calculate painting cost - handle weight-based pricing for galvanizing
    let paintingCost = 0;
    if (selectedPaintColor?.costPerKg) {
      // Weight-based pricing (e.g., galvanizing)
      paintingCost = weight * selectedPaintColor.costPerKg;
    } else {
      // Area-based pricing (standard painting)
      paintingCost = partAreaM2 * costPerM2 * paintingMultiplier;
    }
    
    // Calculate welding time
    const weldingTime = numberOfPins * 0.5 + (numberOfPins > 0 ? 0.3 : 0); // 0.3 min preparation + 0.5 min per pin
    
    // Build operation centers array
    const operationCenters: { operation: string; center: number }[] = [];
    
    // Main process (punching or laser)
    if (finalTimeMinutes > 0) {
      operationCenters.push({
        operation: selectedProcess.id === 'ensis-laser' ? 'Laser Cutting' : 'Punching',
        center: selectedProcess.id === 'ensis-laser' ? 205 : 209
      });
    }
    
    // R2 processing (only for laser + steel)
    if (r2ProcessingTime > 0) {
      operationCenters.push({
        operation: 'R2 apdirbimas',
        center: 208
      });
    }
    
    // Bending
    if (bendingTime > 0) {
      operationCenters.push({
        operation: 'Bending',
        center: 204
      });
    }
    
    // Welding
    if (weldingTime > 0) {
      operationCenters.push({
        operation: 'Welding Pins',
        center: 207
      });
    }
    
    // HAAS DC
    if (haasTime > 0) {
      const haasOp = { operation: 'HAAS', center: 112 };
      if (paintingCost > 0) {
        operationCenters.splice(operationCenters.lenght - 1, 0, haasOp);
      } else {
        operationCenters.push(haasOp);
      }
    }
    // Painting
    if (paintingCost > 0 && selectedPaintColor) {
      let paintingCenterId = 601; // Default aluminum painting
      
      if (selectedPaintColor.id === 'r180') {
        paintingCenterId = 635;
      } else if (selectedPaintColor.id === 'r135') {
        paintingCenterId = 631;
      } else if (selectedPaintColor.id === 'r61') {
        paintingCenterId = 604;
      } else if (selectedPaintColor.id === 'r05') {
        paintingCenterId = 608;
      } else if (selectedMaterial.id === 'zinc') {
        paintingCenterId = 646;
      }
      
      operationCenters.push({
        operation: 'Painting',
        center: paintingCenterId
      });
    }
    
    return {
      material: selectedMaterial,
      process: selectedProcess,
      geometry: { complexity },
      dimensions,
      bendingParameters,
      weldingParameters: { numberOfPins },
      paintingParameters,
      nestingParameters,
      volume,
      weight,
      estimatedTime: finalTimeMinutes,
      bendingTime,
      weldingTime,
      r2ProcessingTime,
      haasTime,
      paintingCost,
      paintColors,
      operationCenters,
      breakdown: {
        baseTimeComponent: selectedProcess.id === 'ensis-laser' ? 0 : 140 / (((width + length) * 2) / 50 + holes),
        preparationTimeComponent: AB4,
        toolSelectionTime: AC4,
        totalSheetTime: finalTimeMinutes,
        timePerPart: finalTimeMinutes
      },
      geometryDetails: {
        baseArea,
        totalHoles: selectedProcess.id === 'ensis-laser' ? holesSmall + holesLarge : holes,
        complexityFactor,
        totalPartsOnSheetX: P4,
        totalPartsOnSheetY: Q4,
        totalPartsOnSheet: Y4,
        materialUsage: {
          sheetArea,
          totalPartArea: baseArea,
          usagePerPart
        }
      }
    };
  }, [selectedMaterial, selectedProcess, geometry, dimensions, bendingParameters, paintingParameters, weldingParameters, nestingParameters]);

  return {
    materials,
    processTypes,
    selectedMaterial,
    selectedProcess,
    dimensions,
    geometry,
    bendingParameters,
    paintingParameters,
    weldingParameters,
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
  };
};
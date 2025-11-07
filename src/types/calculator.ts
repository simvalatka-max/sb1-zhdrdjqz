export interface Material {
  id: string;
  name: string;
  density: number; // kg/m³
  machinabilityFactor: number; // relative to aluminum (1.0)
  cuttingSpeedFactor: number;
  color: string;
}

export interface ProcessType {
  id: string;
  name: string;
  description: string;
  baseTimePerUnit: number; // minutes per unit calculation
  icon: string;
}

export interface HoleSpec {
  diameter: number; // mm
  count: number;
}

export interface GeometryInput {
  complexity: 'basic' | 'moderate';
}

export interface BendingParameters {
  numberOfBendings: number | string;
}

export interface PaintingParameters {
  selectedColorId: string | null;
  sides: 'one' | 'both'; // whether to paint one or both sides
}

export interface PaintColor {
  id: string;
  erpCode: string;
  colorCode: string;
  costPerM2: number;
  costPerKg?: number;
  gloss?: string;
  qualitycoat?: string;
  processType?: string;
}

export interface WeldingParameters {
  numberOfPins: number | string;
}
haasEnabled?: boolean;
haasGroveLenght?: number;
haasGrooveWidth?: number;
haasTotalWidth?: number;
haasTime?: number;
export interface NestingParameters {
  sheetWidth: number; // mm (N4)
  sheetLength: number; // mm (O4)
  retractionX: number; // mm (U4) - constant 20
  retractionY: number; // mm (V4) - constant 4
  distanceBetweenPartsX: number; // mm (W4) - constant 3
  distanceBetweenPartsY: number; // mm (X4) - constant 5
}

export interface CalculationResult {
  material: Material;
  process: ProcessType;
  geometry: GeometryInput;
  dimensions: {
    length: number | string;
    width: number | string;
    thickness: number | string;
    materialLength: number | string;
    materialWidth: number | string;
    holes: number | string;
    holesSmall: number | string;
    holesLarge: number | string;
    complexity: 'basic' | 'moderate';
  };
  bendingParameters: BendingParameters;
  paintingParameters: PaintingParameters;
  weldingParameters: { numberOfPins: number | string };
  nestingParameters: NestingParameters;
  volume: number;
  weight: number;
  estimatedTime: number; // in minutes (E4 formula result)
  bendingTime: number; // in minutes for bending process
  paintingCost: number; // total painting cost
  weldingTime: number; // in minutes for welding process
  r2ProcessingTime: number; // in minutes for R2 processing (laser steel only)
  operationCenters: { operation: string; center: number }[];
  paintColors?: PaintColor[]; // Add paintColors to access color information
  breakdown: {
    baseTimeComponent: number; // T4/S4
    preparationTimeComponent: number; // A4: 0.5/V4
    toolSelectionTime: number; // AC4: IF(Y4>2; 0.35; 0)
    totalSheetTime: number; // Total time for entire sheet
    timePerPart: number; // Time per individual part
  };
  geometryDetails: {
    baseArea: number; // mm²
    totalHoles: number; // D4: C4/250
    complexityFactor: number;
    totalPartsOnSheetX: number; // P4
    totalPartsOnSheetY: number; // Q4
    totalPartsOnSheet: number; // Y4: MAX(P4, Q4)
    materialUsage: {
      sheetArea: number; // mm²
      totalPartArea: number; // mm²
      usagePerPart: number; // fraction 0-1 of sheet used per part
    };
  };
}
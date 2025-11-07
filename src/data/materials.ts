import { Material, ProcessType } from '../types/calculator';

export const materials: Material[] = [
  {
    id: 'aluminum',
    name: 'Aliuminis',
    density: 2700,
    machinabilityFactor: 1.0,
    cuttingSpeedFactor: 1.0,
    color: 'from-gray-300 to-gray-500'
  },
  {
    id: 'zinc',
    name: 'Cinkas',
    density: 6600,
    machinabilityFactor: 1.2,
    cuttingSpeedFactor: 1.1,
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 'steel',
    name: 'Plienas',
    density: 7850,
    machinabilityFactor: 1.5,
    cuttingSpeedFactor: 0.8,
    color: 'from-gray-600 to-gray-800'
  }
];

export const processTypes: ProcessType[] = [
  {
    id: 'amada-punching',
    name: 'Štampas',
    description: 'CNC turret punching machine for precise hole punching and forming',
    baseTimePerUnit: 0.05, // minutes per punch/operation
    icon: 'Target'
  },
  {
    id: 'ensis-laser',
    name: 'Lazeris',
    description: 'High-precision fiber laser cutting system',
    baseTimePerUnit: 0.12, // minutes per cm of cut length
    icon: 'Zap'
  },
];
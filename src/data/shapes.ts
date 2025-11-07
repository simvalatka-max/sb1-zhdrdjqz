import { Shape } from '../types/calculator';

export const predefinedShapes: Shape[] = [
  {
    id: 'rectangle',
    name: 'Rectangle',
    type: 'predefined',
    calculatePerimeter: ({ length, width }) => 2 * (length + width) / 10, // Convert mm to cm
    calculateArea: ({ length, width }) => (length * width) / 100, // Convert mm² to cm²
    calculateOperations: ({ length, width }) => {
      const perimeter = 2 * (length + width) / 10;
      return Math.max(4, Math.ceil(perimeter / 2));
    },
    icon: 'Square'
  },
  {
    id: 'circle',
    name: 'Circle',
    type: 'predefined',
    calculatePerimeter: ({ length }) => Math.PI * length / 10, // length = diameter
    calculateArea: ({ length }) => Math.PI * Math.pow(length / 2, 2) / 100,
    calculateOperations: ({ length }) => {
      const circumference = Math.PI * length / 10;
      return Math.max(8, Math.ceil(circumference / 1.5));
    },
    icon: 'Circle'
  },
  {
    id: 'triangle',
    name: 'Triangle (Equilateral)',
    type: 'predefined',
    calculatePerimeter: ({ length }) => 3 * length / 10, // length = side length
    calculateArea: ({ length }) => (Math.sqrt(3) / 4) * Math.pow(length, 2) / 100,
    calculateOperations: ({ length }) => {
      const perimeter = 3 * length / 10;
      return Math.max(3, Math.ceil(perimeter / 2));
    },
    icon: 'Triangle'
  },
  {
    id: 'hexagon',
    name: 'Hexagon',
    type: 'predefined',
    calculatePerimeter: ({ length }) => 6 * length / 10, // length = side length
    calculateArea: ({ length }) => (3 * Math.sqrt(3) / 2) * Math.pow(length, 2) / 100,
    calculateOperations: ({ length }) => {
      const perimeter = 6 * length / 10;
      return Math.max(6, Math.ceil(perimeter / 1.5));
    },
    icon: 'Hexagon'
  },
  {
    id: 'l-shape',
    name: 'L-Shape',
    type: 'predefined',
    calculatePerimeter: ({ length, width }) => {
      // Assuming L-shape with equal leg widths
      const legWidth = width / 2;
      return 2 * (length + width + legWidth) / 10;
    },
    calculateArea: ({ length, width }) => {
      const legWidth = width / 2;
      return (length * legWidth + width * legWidth - legWidth * legWidth) / 100;
    },
    calculateOperations: ({ length, width }) => {
      const perimeter = 2 * (length + width + width / 2) / 10;
      return Math.max(6, Math.ceil(perimeter / 1.8));
    },
    icon: 'CornerDownRight'
  },
  {
    id: 'slot',
    name: 'Slotted Rectangle',
    type: 'predefined',
    calculatePerimeter: ({ length, width }) => {
      // Rectangle with internal slot
      const slotLength = length * 0.6;
      const slotWidth = width * 0.2;
      const outerPerimeter = 2 * (length + width) / 10;
      const slotPerimeter = 2 * (slotLength + slotWidth) / 10;
      return outerPerimeter + slotPerimeter;
    },
    calculateArea: ({ length, width }) => {
      const slotLength = length * 0.6;
      const slotWidth = width * 0.2;
      const outerArea = (length * width) / 100;
      const slotArea = (slotLength * slotWidth) / 100;
      return outerArea - slotArea;
    },
    calculateOperations: ({ length, width }) => {
      const totalPerimeter = 2 * (length + width + length * 0.6 + width * 0.2) / 10;
      return Math.max(8, Math.ceil(totalPerimeter / 1.5));
    },
    icon: 'Minus'
  }
];
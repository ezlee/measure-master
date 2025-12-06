import React from 'react';
import { UnitCategory, CategoryData, UnitDefinition } from './types';

// Simple SVG Icons
export const Icons = {
  Length: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 22V8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14"/><path d="M8 6V4H4v2"/><path d="M12 6V4"/><path d="M16 6V4"/><path d="M20 6V4"/></svg>
  ),
  Weight: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3 4 5"/><path d="M5 21 4 19"/><path d="M19 21 20 19"/><path d="M19 3 20 5"/></svg>
  ),
  Volume: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 2v11h-2v-3H9v3H7V2"/><path d="M7 13h10a4 4 0 0 1 4 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a4 4 0 0 1 4-4Z"/></svg>
  ),
  Temperature: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>
  ),
  Speed: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
  ),
  Pressure: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16.2 7.8 12 12"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.93 19.07 1.41-1.41"/><path d="m17.66 6.34 1.41-1.41"/></svg>
  ),
  Robot: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="12" x="3" y="10" rx="2"/><circle cx="12" cy="16" r="2"/><path d="M12 8V4"/><path d="M8 4h8"/><path d="M7 22h10"/></svg>
  ),
  ArrowRight: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  )
};

// Helper for linear conversions
const linear = (factor: number) => ({
  toBase: (v: number) => v * factor,
  fromBase: (v: number) => v / factor,
});

export const UNIT_DATA: Record<UnitCategory, CategoryData> = {
  [UnitCategory.LENGTH]: {
    color: 'bg-blue-500',
    icon: Icons.Length,
    baseUnit: 'meter',
    description: 'Length measures how long, tall, or far apart things are.',
    units: [
      { id: 'km', name: 'Kilometer', abbr: 'km', system: 'metric', ...linear(1000) },
      { id: 'm', name: 'Meter', abbr: 'm', system: 'metric', ...linear(1) },
      { id: 'cm', name: 'Centimeter', abbr: 'cm', system: 'metric', ...linear(0.01) },
      { id: 'mm', name: 'Millimeter', abbr: 'mm', system: 'metric', ...linear(0.001) },
      { id: 'mi', name: 'Mile', abbr: 'mi', system: 'english', ...linear(1609.34) },
      { id: 'yd', name: 'Yard', abbr: 'yd', system: 'english', ...linear(0.9144) },
      { id: 'ft', name: 'Foot', abbr: 'ft', system: 'english', ...linear(0.3048) },
      { id: 'in', name: 'Inch', abbr: 'in', system: 'english', ...linear(0.0254) },
    ]
  },
  [UnitCategory.WEIGHT]: {
    color: 'bg-green-500',
    icon: Icons.Weight,
    baseUnit: 'gram',
    description: 'Weight (or Mass) measures how heavy an object is.',
    units: [
      { id: 'kg', name: 'Kilogram', abbr: 'kg', system: 'metric', ...linear(1000) },
      { id: 'g', name: 'Gram', abbr: 'g', system: 'metric', ...linear(1) },
      { id: 'mg', name: 'Milligram', abbr: 'mg', system: 'metric', ...linear(0.001) },
      { id: 'ton', name: 'Ton (US)', abbr: 'ton', system: 'english', ...linear(907185) },
      { id: 'lb', name: 'Pound', abbr: 'lb', system: 'english', ...linear(453.592) },
      { id: 'oz', name: 'Ounce', abbr: 'oz', system: 'english', ...linear(28.3495) },
    ]
  },
  [UnitCategory.VOLUME]: {
    color: 'bg-orange-500',
    icon: Icons.Volume,
    baseUnit: 'liter',
    description: 'Volume measures how much space a liquid takes up.',
    units: [
      { id: 'l', name: 'Liter', abbr: 'l', system: 'metric', ...linear(1) },
      { id: 'ml', name: 'Milliliter', abbr: 'ml', system: 'metric', ...linear(0.001) },
      { id: 'gal', name: 'Gallon (US)', abbr: 'gal', system: 'english', ...linear(3.78541) },
      { id: 'qt', name: 'Quart', abbr: 'qt', system: 'english', ...linear(0.946353) },
      { id: 'pt', name: 'Pint', abbr: 'pt', system: 'english', ...linear(0.473176) },
      { id: 'cup', name: 'Cup', abbr: 'cup', system: 'english', ...linear(0.24) }, // Approx for grade 5 simplified
      { id: 'floz', name: 'Fluid Ounce', abbr: 'fl oz', system: 'english', ...linear(0.0295735) },
    ]
  },
  [UnitCategory.TEMPERATURE]: {
    color: 'bg-red-500',
    icon: Icons.Temperature,
    baseUnit: 'celsius',
    description: 'Temperature measures how hot or cold something is.',
    units: [
      { 
        id: 'c', name: 'Celsius', abbr: '°C', system: 'metric',
        toBase: (v) => v, 
        fromBase: (v) => v 
      },
      { 
        id: 'f', name: 'Fahrenheit', abbr: '°F', system: 'english',
        toBase: (v) => (v - 32) * 5/9, 
        fromBase: (v) => (v * 9/5) + 32 
      },
      { 
        id: 'k', name: 'Kelvin', abbr: 'K', system: 'metric',
        toBase: (v) => v - 273.15, 
        fromBase: (v) => v + 273.15 
      },
    ]
  },
  [UnitCategory.SPEED]: {
    color: 'bg-cyan-500',
    icon: Icons.Speed,
    baseUnit: 'meters_per_second',
    description: 'Speed measures how fast something is moving.',
    units: [
      { id: 'kmh', name: 'Kilometer/Hour', abbr: 'km/h', system: 'metric', ...linear(0.277778) },
      { id: 'ms', name: 'Meter/Second', abbr: 'm/s', system: 'metric', ...linear(1) },
      { id: 'mph', name: 'Miles/Hour', abbr: 'mph', system: 'english', ...linear(0.44704) },
      { id: 'fts', name: 'Foot/Second', abbr: 'ft/s', system: 'english', ...linear(0.3048) },
      { id: 'kn', name: 'Knot', abbr: 'kn', system: 'metric', ...linear(0.514444) },
    ]
  },
  [UnitCategory.PRESSURE]: {
    color: 'bg-pink-500',
    icon: Icons.Pressure,
    baseUnit: 'pascal',
    description: 'Pressure measures how much force is pushing on an area.',
    units: [
      { id: 'kpa', name: 'Kilopascal', abbr: 'kPa', system: 'metric', ...linear(1000) },
      { id: 'pa', name: 'Pascal', abbr: 'Pa', system: 'metric', ...linear(1) },
      { id: 'bar', name: 'Bar', abbr: 'bar', system: 'metric', ...linear(100000) },
      { id: 'psi', name: 'PSI', abbr: 'psi', system: 'english', ...linear(6894.76) },
      { id: 'atm', name: 'Atmosphere', abbr: 'atm', system: 'english', ...linear(101325) },
    ]
  }
};
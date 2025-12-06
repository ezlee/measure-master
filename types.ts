import React from 'react';

export enum UnitCategory {
  LENGTH = 'Length',
  WEIGHT = 'Weight',
  VOLUME = 'Volume',
  TEMPERATURE = 'Temperature',
  SPEED = 'Speed',
  PRESSURE = 'Pressure'
}

export interface UnitDefinition {
  id: string;
  name: string;
  abbr: string;
  system: 'metric' | 'english';
  toBase: (val: number) => number;
  fromBase: (val: number) => number;
}

export interface CategoryData {
  color: string;
  icon: React.ReactNode;
  units: UnitDefinition[];
  baseUnit: string; // Internal base unit for conversion logic (e.g., meters for length)
  description: string;
}

export interface WordProblem {
  question: string;
  answer: string;
}
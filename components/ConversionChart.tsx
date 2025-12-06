import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Label } from 'recharts';
import { UnitDefinition } from '../types';

interface ConversionChartProps {
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  categoryName: string;
}

const ConversionChart: React.FC<ConversionChartProps> = ({ fromUnit, toUnit, categoryName }) => {
  // Generate data points for the graph
  const generateData = () => {
    const points = [];
    // Different scales for different unit types to make graph look good
    let step = 1;
    let max = 10;
    
    // Adjust scale for temperature or large ratios
    if (categoryName === 'Temperature') {
      step = 10;
      max = 100;
    } else {
      // rough heuristic to prevent huge numbers
      const ratio = toUnit.fromBase(fromUnit.toBase(1));
      if (ratio > 100) max = 1; 
      else if (ratio < 0.01) max = 1000;
      
      step = max / 10;
    }

    for (let i = 0; i <= 10; i++) {
      const val = i * step;
      // Convert 'val' (in fromUnit) -> base -> toUnit
      const converted = toUnit.fromBase(fromUnit.toBase(val));
      points.push({
        input: parseFloat(val.toFixed(2)),
        output: parseFloat(converted.toFixed(2))
      });
    }
    return points;
  };

  const data = generateData();

  return (
    <div className="w-full h-64 bg-slate-800 p-4 rounded-xl shadow-lg border border-slate-700">
      <h3 className="text-center font-bold text-slate-200 mb-2 font-comic">
        Visualizing {fromUnit.abbr} vs {toUnit.abbr}
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="input" stroke="#94a3b8" fontSize={12} tick={{fill: '#94a3b8'}}>
            <Label value={fromUnit.abbr} offset={0} position="insideBottom" fill="#94a3b8" />
          </XAxis>
          <YAxis stroke="#94a3b8" fontSize={12} tick={{fill: '#94a3b8'}}>
             <Label value={toUnit.abbr} angle={-90} position="insideLeft" fill="#94a3b8" />
          </YAxis>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f1f5f9' }}
            itemStyle={{ color: '#cbd5e1' }}
            labelStyle={{ color: '#e2e8f0' }}
            formatter={(value: number) => [`${value} ${toUnit.abbr}`, 'Result']}
            labelFormatter={(label: number) => `${label} ${fromUnit.abbr}`}
          />
          <Line 
            type="monotone" 
            dataKey="output" 
            stroke="#6366f1" 
            strokeWidth={3} 
            dot={{ r: 4, fill: '#6366f1', strokeWidth: 0 }} 
            activeDot={{ r: 6, fill: '#818cf8' }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ConversionChart;
import React, { useState, useMemo } from 'react';
import { UnitCategory, UnitDefinition } from './types';
import { Icons, UNIT_DATA } from './constants';
import ConversionChart from './components/ConversionChart';
import GeminiTutor from './components/GeminiTutor';

const App = () => {
  const [activeCategory, setActiveCategory] = useState<UnitCategory>(UnitCategory.LENGTH);
  
  // Get data for current category
  const categoryData = UNIT_DATA[activeCategory];
  
  // State for converter
  const [fromUnitId, setFromUnitId] = useState<string>(categoryData.units[0].id);
  const [toUnitId, setToUnitId] = useState<string>(categoryData.units.find(u => u.system !== categoryData.units[0].system)?.id || categoryData.units[1].id);
  const [inputValue, setInputValue] = useState<string>('1');

  // Helpers to find unit objects
  const fromUnit = categoryData.units.find(u => u.id === fromUnitId) || categoryData.units[0];
  const toUnit = categoryData.units.find(u => u.id === toUnitId) || categoryData.units[1];

  // Handler for category change
  const handleCategoryChange = (cat: UnitCategory) => {
    setActiveCategory(cat);
    const newData = UNIT_DATA[cat];
    // Default to first Metric -> first English if possible
    const firstMetric = newData.units.find(u => u.system === 'metric') || newData.units[0];
    const firstEnglish = newData.units.find(u => u.system === 'english') || newData.units[1];
    setFromUnitId(firstMetric.id);
    setToUnitId(firstEnglish.id);
    setInputValue('1');
  };

  // Handler to swap units
  const handleSwap = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  };

  // Calculation Logic
  const result = useMemo(() => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return '...';
    const base = fromUnit.toBase(val);
    const converted = toUnit.fromBase(base);
    // Format nicely
    return Number.isInteger(converted) ? converted.toString() : converted.toFixed(4).replace(/\.?0+$/, '');
  }, [inputValue, fromUnit, toUnit]);

  // Generate a Reference Table dynamically
  const referenceTable = useMemo(() => {
    // Show top 5 common values
    const valuesToCheck = [1, 5, 10, 50, 100];
    return valuesToCheck.map(val => {
      const base = fromUnit.toBase(val);
      const res = toUnit.fromBase(base);
      return { 
        input: val, 
        output: Number.isInteger(res) ? res.toString() : res.toFixed(2)
      };
    });
  }, [fromUnit, toUnit]);


  return (
    <div className="min-h-screen bg-slate-950 pb-20 text-slate-100">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-md shadow-slate-900/50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
           <div className="flex items-center gap-2">
             <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5"/><path d="M16 16v-3a2 2 0 0 0-4 0v6a2 2 0 0 0 4 0v-3"/><path d="M16 16h6v4a2 2 0 0 1-2 2h-4"/></svg>
             </div>
             <div>
               <h1 className="text-2xl font-bold text-white tracking-tight">MeasureMaster 5000</h1>
               <p className="text-xs text-slate-400 font-medium">Metric ↔ English Converter</p>
             </div>
           </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8">
        
        {/* Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {Object.values(UnitCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`
                flex items-center justify-center gap-2 py-4 px-4 rounded-xl transition-all duration-200 font-bold text-lg border
                ${activeCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 scale-[1.02] border-indigo-500' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border-slate-700 hover:text-slate-200'}
              `}
            >
              {UNIT_DATA[cat].icon}
              {cat}
            </button>
          ))}
        </div>

        {/* Hero Section / Main Converter */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-7 space-y-6">
            <div className={`p-6 rounded-2xl shadow-lg border border-slate-700 bg-slate-800`}>
               <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2 font-comic">
                 <span className={`w-3 h-8 rounded-full ${categoryData.color}`}></span>
                 Interactive Converter
               </h2>

               <div className="flex flex-col gap-6">
                 {/* FROM */}
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Convert</label>
                   <div className="flex flex-col sm:flex-row gap-4">
                     <input 
                       type="number" 
                       value={inputValue}
                       onChange={(e) => setInputValue(e.target.value)}
                       className="w-full sm:w-1/3 min-w-[140px] text-4xl font-bold text-white bg-slate-900 border-2 border-slate-700 rounded-xl px-4 py-3 focus:border-indigo-500 focus:outline-none transition-colors"
                     />
                     <select 
                        value={fromUnitId}
                        onChange={(e) => setFromUnitId(e.target.value)}
                        className="w-full sm:flex-1 min-w-[120px] bg-slate-700 border-r-8 border-transparent px-4 py-2 rounded-xl font-bold text-slate-200 cursor-pointer hover:bg-slate-600 focus:outline-none"
                     >
                        <optgroup label="Metric" className="bg-slate-800">
                          {categoryData.units.filter(u => u.system === 'metric').map(u => (
                            <option key={u.id} value={u.id}>{u.name} ({u.abbr})</option>
                          ))}
                        </optgroup>
                        <optgroup label="English" className="bg-slate-800">
                          {categoryData.units.filter(u => u.system === 'english').map(u => (
                            <option key={u.id} value={u.id}>{u.name} ({u.abbr})</option>
                          ))}
                        </optgroup>
                     </select>
                   </div>
                 </div>

                 {/* SWAP BUTTON */}
                 <div className="flex justify-center -my-3 z-10 relative">
                    <button 
                       onClick={handleSwap}
                       className="group bg-slate-700 p-2 rounded-full border border-slate-600 shadow-md text-slate-300 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-slate-600 transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                       title="Swap units"
                    >
                       <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-180 transition-transform duration-300">
                          <path d="m3 16 4 4 4-4"/>
                          <path d="M7 20V4"/>
                          <path d="m21 8-4-4-4 4"/>
                          <path d="M17 4v16"/>
                       </svg>
                    </button>
                 </div>

                 {/* TO */}
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-wide">To Result</label>
                   <div className="flex flex-col sm:flex-row gap-4">
                     <div className="w-full sm:w-1/3 min-w-[140px] text-4xl font-bold text-indigo-300 bg-indigo-950 border-2 border-indigo-900/50 rounded-xl px-4 py-3 flex items-center overflow-hidden">
                       {result}
                     </div>
                     <select 
                        value={toUnitId}
                        onChange={(e) => setToUnitId(e.target.value)}
                        className="w-full sm:flex-1 min-w-[120px] bg-slate-700 border-r-8 border-transparent px-4 py-2 rounded-xl font-bold text-slate-200 cursor-pointer hover:bg-slate-600 focus:outline-none"
                     >
                        <optgroup label="Metric" className="bg-slate-800">
                          {categoryData.units.filter(u => u.system === 'metric').map(u => (
                            <option key={u.id} value={u.id}>{u.name} ({u.abbr})</option>
                          ))}
                        </optgroup>
                        <optgroup label="English" className="bg-slate-800">
                          {categoryData.units.filter(u => u.system === 'english').map(u => (
                            <option key={u.id} value={u.id}>{u.name} ({u.abbr})</option>
                          ))}
                        </optgroup>
                     </select>
                   </div>
                 </div>
               </div>

               {/* Formula Hint */}
               <div className="mt-6 p-4 bg-yellow-900/20 rounded-xl border border-yellow-900/50 text-yellow-200 text-sm font-medium flex gap-3 items-start">
                  <span className="text-xl">💡</span>
                  <div>
                    <span className="font-bold block text-yellow-100 mb-1">Did you know?</span>
                    To go from <strong>{fromUnit.name}</strong> to <strong>{toUnit.name}</strong>, you can assume 
                    1 {fromUnit.abbr} ≈ {toUnit.fromBase(fromUnit.toBase(1)).toFixed(4)} {toUnit.abbr}.
                  </div>
               </div>
            </div>

            {/* AI Tutor Section */}
            <GeminiTutor 
              category={activeCategory} 
              fromUnit={fromUnit} 
              toUnit={toUnit} 
            />
          </div>

          {/* Right Column: Reference & Chart */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Reference Table */}
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
              <h3 className="text-lg font-bold text-slate-200 mb-4 font-comic">Quick Cheat Sheet</h3>
              <div className="overflow-hidden rounded-xl border border-slate-700">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-900/50 text-slate-400 uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="px-4 py-3">{fromUnit.name} ({fromUnit.abbr})</th>
                      <th className="px-4 py-3">{toUnit.name} ({toUnit.abbr})</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700">
                    {referenceTable.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-700/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-300">{row.input}</td>
                        <td className="px-4 py-3 font-bold text-indigo-400">{row.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart */}
            <ConversionChart 
              fromUnit={fromUnit} 
              toUnit={toUnit} 
              categoryName={activeCategory} 
            />

            {/* Visual Context */}
            <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 relative overflow-hidden">
               <img src="https://picsum.photos/400/200?blur=2" alt="Measurement Background" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" />
               <div className="relative z-10">
                 <h3 className="text-lg font-bold text-slate-200 mb-2 font-comic">Measurement Fact</h3>
                 <p className="text-slate-400 text-sm leading-relaxed">
                   {categoryData.description}
                   <br/><br/>
                   In the <strong>Metric System</strong>, everything is based on the number 10!
                   In the <strong>English System</strong>, things are a bit tricker (12 inches in a foot, 16 ounces in a pound). That's why having a converter is super handy!
                 </p>
               </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
};

export default App;
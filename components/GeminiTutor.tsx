import React, { useState, useEffect } from 'react';
import { generateWordProblems } from '../services/geminiService';
import { WordProblem, UnitDefinition } from '../types';
import { Icons } from '../constants';

interface GeminiTutorProps {
  category: string;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
}

const GeminiTutor: React.FC<GeminiTutorProps> = ({ category, fromUnit, toUnit }) => {
  const [problems, setProblems] = useState<WordProblem[]>([]);
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const fetchProblems = async () => {
    setLoading(true);
    setRevealed({});
    const data = await generateWordProblems(category, fromUnit.name, toUnit.name);
    setProblems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProblems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromUnit.id, toUnit.id, category]);

  const toggleAnswer = (idx: number) => {
    setRevealed(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-slate-800 border-2 border-slate-700 rounded-2xl p-6 mt-8 relative overflow-hidden shadow-lg">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
           <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-400">
               {Icons.Robot.props.children}
           </svg>
        </div>

      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-md">
            {Icons.Robot}
        </div>
        <h3 className="text-xl font-bold text-indigo-300 font-comic">AI Math Buddy</h3>
      </div>
      
      <p className="text-indigo-200 mb-6 relative z-10">
        Here are some fun word problems for <strong>{fromUnit.name}</strong> to <strong>{toUnit.name}</strong>!
      </p>

      {loading ? (
        <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-24 bg-slate-700 rounded-xl w-full"></div>
            <div className="h-24 bg-slate-700 rounded-xl w-full"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {problems.map((prob, idx) => (
                <div key={idx} className="bg-slate-900 p-5 rounded-xl shadow-sm border border-slate-700 flex flex-col justify-between hover:shadow-md hover:border-slate-600 transition-all">
                    <p className="font-medium text-slate-200 mb-4 text-lg">"{prob.question}"</p>
                    <button 
                        onClick={() => toggleAnswer(idx)}
                        className={`mt-auto self-start px-4 py-2 rounded-full text-sm font-bold transition-colors ${
                            revealed[idx] 
                            ? "bg-emerald-900/30 text-emerald-300 border border-emerald-800 hover:bg-emerald-900/50" 
                            : "bg-indigo-900/50 text-indigo-300 border border-indigo-800 hover:bg-indigo-900"
                        }`}
                    >
                        {revealed[idx] ? `Answer: ${prob.answer}` : "Show Answer"}
                    </button>
                </div>
            ))}
        </div>
      )}

      {!loading && problems.length === 0 && (
          <div className="text-center p-4 text-slate-500 italic">
              AI Tutor is taking a nap. (Check API Key)
          </div>
      )}
      
      <div className="mt-6 flex justify-center relative z-10">
          <button 
            onClick={fetchProblems}
            disabled={loading}
            className="text-indigo-400 underline font-semibold hover:text-indigo-300 disabled:opacity-50"
          >
            Generate New Problems
          </button>
      </div>
    </div>
  );
};

export default GeminiTutor;
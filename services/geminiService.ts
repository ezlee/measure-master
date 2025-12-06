import { GoogleGenAI, Type } from "@google/genai";
import { WordProblem } from '../types';

const getAiClient = () => {
  // Safe check for env var in runtime
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateWordProblems = async (
  category: string, 
  fromUnit: string, 
  toUnit: string
): Promise<WordProblem[]> => {
  const ai = getAiClient();
  if (!ai) {
    console.warn("API Key not found, returning mock data");
    return [
      { question: "API Key Missing: Please convert 10 " + fromUnit + " to " + toUnit + ".", answer: "Please configure the API Key to see real AI examples." }
    ];
  }

  try {
    const prompt = `
      Create 2 fun, simple math word problems suitable for a 5th grade student.
      The problems should involve converting from ${fromUnit} to ${toUnit} (Measurement Category: ${category}).
      Keep the numbers relatively simple (integers or simple decimals).
      Provide the answer clearly.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The word problem text" },
              answer: { type: Type.STRING, description: "The solution with units" }
            },
            required: ["question", "answer"]
          }
        },
        systemInstruction: "You are a helpful math tutor for 5th graders. Be encouraging and clear.",
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as WordProblem[];
    }
    return [];
  } catch (error) {
    console.error("Error generating word problems:", error);
    return [
      { question: `Can you figure out how many ${toUnit} are in 5 ${fromUnit}?`, answer: "Check the table above!" }
    ];
  }
};

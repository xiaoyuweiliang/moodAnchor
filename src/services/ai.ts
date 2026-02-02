import { GoogleGenAI, Type } from '@google/genai';
import Constants from 'expo-constants';
import { MoodConfig, Task } from '@/types';

const apiKey = Constants.expoConfig?.extra?.geminiApiKey || process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateReflectionQuestions = async (mood: MoodConfig, userInput: string): Promise<string[]> => {
  if (!ai) return ['Are you holding tension in your body?', 'Is there something you need to say?', 'Can you take a deep breath right now?'];
  try {
    const prompt = `User Mood: ${mood.label}\nUser Context: "${userInput}"\nGenerate exactly 3 simple, gentle, yes/no questions. Output JSON: ["Q1?", "Q2?", "Q3?"]`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: { type: Type.ARRAY, items: { type: Type.STRING } } },
    });
    const questions = JSON.parse(response.text || '[]');
    return questions.length > 0 ? questions : ['Is this feeling new to you?', 'Do you feel safe expressing this?', 'Can you give yourself permission to rest?'];
  } catch {
    return ['Are you holding tension in your body?', 'Is there something you need to say?', 'Can you take a deep breath right now?'];
  }
};

export const generateClosingAdvice = async (
  mood: MoodConfig,
  userInput: string,
  qaHistory: { question: string; answer: string }[]
): Promise<{ tasks: Task[]; comfortMessage: string }> => {
  const fallback = {
    tasks: [
      { id: 'err1', text: 'Rest your eyes.', completed: false },
      { id: 'err2', text: 'Drink some water.', completed: false },
      { id: 'err3', text: 'Stretch your arms.', completed: false },
    ],
    comfortMessage: 'Peace is within you.',
  };
  if (!ai) return fallback;
  try {
    const prompt = `User Mood: ${mood.label}\nUser Context: "${userInput}"\nReflection: ${JSON.stringify(qaHistory)}\n1. Short comfort message (max 10 words). 2. Three tiny self-care acts. Output JSON: { "comfortMessage": "...", "tasks": ["...", "...", "..."] }`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: { type: Type.OBJECT, properties: { comfortMessage: { type: Type.STRING }, tasks: { type: Type.ARRAY, items: { type: Type.STRING } } } },
      },
    });
    const json = JSON.parse(response.text || '{}');
    const taskStrings = json.tasks || ['Take three deep breaths.', 'Drink a glass of water.', 'Look at the sky.'];
    const comfortMessage = json.comfortMessage || 'You are exactly where you need to be.';
    return {
      tasks: taskStrings.map((t: string, i: number) => ({ id: `task-${Date.now()}-${i}`, text: t, completed: false })),
      comfortMessage,
    };
  } catch {
    return fallback;
  }
};

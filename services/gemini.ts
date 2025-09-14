
import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";
// FIX: Add .ts extension to import
import type { Language, VocabularyWord } from '../types.ts';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

export const generateVocabulary = async (topic: string, language: Language): Promise<VocabularyWord[]> => {
  const otherLanguage = language === 'French' ? 'English' : 'French';
  const prompt = `Generate a list of 10 common ${language} vocabulary words related to the topic "${topic}". For each word, provide the word itself, its ${otherLanguage} translation, and an example sentence in ${language}.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING },
              translation: { type: Type.STRING },
              example: { type: Type.STRING },
            },
            required: ["word", "translation", "example"],
          },
        },
      },
    });

    const jsonString = response.text.trim();
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error generating vocabulary:", error);
    throw new Error("Failed to generate vocabulary from AI.");
  }
};

export const explainGrammar = async (topic: string, language: Language): Promise<string> => {
  const prompt = `As a language tutor, explain the grammar concept of "${topic}" in ${language}. Keep the explanation clear, concise, and suitable for a beginner. Provide simple examples. Format the output using markdown.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error explaining grammar:", error);
    throw new Error("Failed to get grammar explanation from AI.");
  }
};

export const generateGrammarExamples = async (topic: string, language: Language): Promise<string[]> => {
  const prompt = `Generate 3 distinct example sentences in ${language} that clearly illustrate the grammar concept of "${topic}". The examples should be simple and easy for a beginner to understand.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: "An example sentence illustrating the grammar rule."
          },
        },
      },
    });

    const jsonString = response.text.trim();
    if (!jsonString) return [];
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error generating grammar examples:", error);
    throw new Error("Failed to generate grammar examples from AI.");
  }
};

export const translateText = async (text: string, from: Language, to: Language): Promise<string> => {
  const prompt = `Translate the following text from ${from} to ${to}: "${text}"`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error translating text:", error);
    throw new Error("Failed to translate text.");
  }
};

export const createTutorChat = (language: Language): Chat => {
  return ai.chats.create({
    model,
    config: {
      systemInstruction: `You are a friendly and patient ${language} language tutor. Your role is to help the user practice their conversation skills. Keep your responses encouraging and relatively simple. If the user makes a mistake, gently correct them and explain the correction. Ask questions to keep the conversation flowing.`,
    },
  });
};

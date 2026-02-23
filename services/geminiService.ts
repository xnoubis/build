import { GoogleGenAI, Type } from "@google/genai";
import { BUILDER_PERSONA } from '../constants';
import { BuilderArtifact, ArtifactType } from '../types';

// Initialize Gemini Client
// API Key is assumed to be in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePrototype = async (userInput: string): Promise<BuilderArtifact> => {
  try {
    const modelId = 'gemini-2.5-flash'; 

    const response = await ai.models.generateContent({
      model: modelId,
      contents: userInput,
      config: {
        systemInstruction: BUILDER_PERSONA,
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                phase_1_analysis: { type: Type.STRING },
                artifact_type: { type: Type.STRING, enum: [ArtifactType.CODE, ArtifactType.DOCUMENT, ArtifactType.CLI, ArtifactType.REACT, ArtifactType.ANALYSIS] },
                filename: { type: Type.STRING },
                content: { type: Type.STRING },
                usage_instructions: { type: Type.STRING },
                limitations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["phase_1_analysis", "artifact_type", "filename", "content", "usage_instructions", "limitations"]
        }
      },
    });

    const text = response.text;
    if (!text) {
        throw new Error("Empty response from Builder.");
    }

    try {
        const artifact = JSON.parse(text) as BuilderArtifact;
        return artifact;
    } catch (e) {
        console.error("JSON Parse Error", text);
        throw new Error("Builder failed to structure the artifact properly.");
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

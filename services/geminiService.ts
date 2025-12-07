
import { GoogleGenAI, Type } from "@google/genai";
import { PromptResult, Language } from "../types";

const apiKey = process.env.API_KEY;

// Initialize Gemini Client
const getAiClient = () => new GoogleGenAI({ apiKey: apiKey });

const getLanguageName = (lang: Language): string => {
    switch (lang) {
        case 'vi': return 'Vietnamese';
        case 'zh': return 'Chinese';
        case 'en': default: return 'English';
    }
}

export const generateVeoPrompt = async (
  imageBase64: string,
  motion: string,
  camera: string,
  extraContext: string,
  language: Language
): Promise<PromptResult> => {
  const ai = getAiClient();
  const targetLang = getLanguageName(language);

  const promptText = `
    You are an expert at creating prompts for next-generation AI video models (like Veo, Sora, Gen-3).
    
    Task:
    Analyze the provided image and write an optimal prompt structure to turn this image into a video.
    
    User Configuration (CRITICAL):
    - Motion Level: ${motion}
    - Camera Style: ${camera}
    - User Instructions / Extra Notes: ${extraContext || "None"}

    IMPORTANT: You MUST incorporate the "User Instructions / Extra Notes" into the final 'englishPrompt' if they are provided. The generated prompt should seamlessly blend the visual description of the image with the user's specific request.

    Please return the result in JSON format with the following structure:
    1. englishPrompt: The main prompt in English (AI video models understand English best). Describe in detail the subject, action, lighting, materials, physics, camera movement. Use cinematic vocabulary. MAKE SURE the "User Instructions" are included in this text.
    2. explanation: A brief explanation in ${targetLang} about the idea of the video that will be generated.
    3. technicalDetails: Technical specifications (aspect ratio, FPS, lighting style) concisely in English.
  `;

  try {
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: cleanBase64
            }
          },
          { text: promptText }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            englishPrompt: { type: Type.STRING },
            explanation: { type: Type.STRING },
            technicalDetails: { type: Type.STRING }
          },
          required: ["englishPrompt", "explanation", "technicalDetails"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as PromptResult;
    }
    
    throw new Error("No response from Gemini.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Error generating prompt.");
  }
};

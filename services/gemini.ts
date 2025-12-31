
import { GoogleGenAI } from "@google/genai";

// Always initialize with named parameter and direct process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingCopy = async (productName: string, category: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Gere uma descrição curta e atraente de marketing (máximo 150 caracteres) para um produto agrícola chamado "${productName}" da categoria "${category}". Use um tom rústico e natural em Português do Brasil.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 60,
      }
    });

    // Access text property directly
    return response.text?.trim() || "Produto fresco direto do produtor rural para sua mesa.";
  } catch (error) {
    console.error("Error generating copy:", error);
    return "Qualidade garantida diretamente por parceiros da CasATM.";
  }
};

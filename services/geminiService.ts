import { GoogleGenAI } from "@google/genai";

// Helper to get the client instance. 
// We create it on demand to ensure it uses the latest API_KEY from the environment if it changes.
const getAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const askLaundryExpert = async (userQuery: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `You are a friendly and professional laundry expert assistant for THE LAUNDRYCO. 
        Your goal is to help customers with questions about stain removal, fabric care, and our services.
        
        Our Business Details:
        - Name: THE LAUNDRYCO
        - Address: Riffa / Bukowarah, Block 923, Road 19, Building 23, Flat/Shop 0
        - Services: Washing, Dry Cleaning, Delicate Textile Care, Fur Product Cleaning, Pickup & Delivery.
        
        Keep answers concise (under 100 words), helpful, and polite. If a stain sounds too difficult, recommend they bring it to our professionals at THE LAUNDRYCO to avoid damaging the garment.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request right now. Please try again.";
  } catch (error) {
    console.error("Error querying Gemini:", error);
    return "I am currently experiencing high traffic. Please contact our shop directly.";
  }
};

export type AspectRatio = "16:9" | "4:3" | "1:1" | "3:4" | "9:16";

export const generateLaundryImage = async (prompt: string, aspectRatio: AspectRatio = "16:9"): Promise<string | null> => {
  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
          imageSize: "1K"
        }
      }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};
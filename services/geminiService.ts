
import { GoogleGenAI, Type } from "@google/genai";
import type { Streamer } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      username: {
        type: Type.STRING,
        description: "El nombre de usuario del streamer. Debe ser creativo y único.",
      },
      category: {
        type: Type.STRING,
        description: "El juego o categoría principal que el streamer está transmitiendo.",
      },
      description: {
        type: Type.STRING,
        description: "Una breve descripción (1-2 frases) explicando por qué este streamer encaja con la petición del usuario. Debe ser persuasiva y destacar sus puntos fuertes.",
      },
      tags: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "Una lista de 3 a 5 etiquetas relevantes que describan el estilo del streamer (ej: 'Relajado', 'Competitivo', 'Interactivo con el chat', 'Español').",
      },
    },
    required: ["username", "category", "description", "tags"],
  },
};

export async function fetchRecommendations(query: string): Promise<Streamer[]> {
  const systemInstruction = `Eres un experto en la plataforma Twitch y un asistente de recomendación de contenido. Tu tarea es analizar la petición de un usuario y generar una lista de 3 a 5 streamers ficticios de Twitch que encajen perfectamente con su descripción. Los nombres de usuario deben sonar realistas. Responde siempre en español y en formato JSON.`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      throw new Error("La respuesta de la IA estaba vacía.");
    }
    
    const parsedResponse = JSON.parse(jsonText);

    // Basic validation to ensure the response is an array
    if (!Array.isArray(parsedResponse)) {
        throw new Error("La respuesta de la IA no tiene el formato esperado (no es un array).");
    }

    return parsedResponse as Streamer[];

  } catch (error) {
    console.error("Error fetching recommendations from Gemini:", error);
    throw new Error("No se pudieron obtener las recomendaciones de la IA.");
  }
}

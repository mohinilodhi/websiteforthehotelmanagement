import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Hotel } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const hotelSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    name: { type: Type.STRING },
    location: { type: Type.STRING },
    price: { type: Type.NUMBER },
    rating: { type: Type.NUMBER },
    reviewsCount: { type: Type.NUMBER },
    description: { type: Type.STRING },
    amenities: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    },
    reviews: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          author: { type: Type.STRING },
          rating: { type: Type.NUMBER },
          text: { type: Type.STRING },
          date: { type: Type.STRING }
        }
      }
    },
    coordinates: {
        type: Type.OBJECT,
        properties: {
            lat: { type: Type.NUMBER },
            lng: { type: Type.NUMBER }
        }
    }
  },
  required: ["id", "name", "location", "price", "rating", "description", "amenities", "reviews", "coordinates"]
};

export const fetchFeaturedHotels = async (): Promise<Hotel[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate 5 luxurious, distinct featured hotels from around the world (e.g., Paris, Bali, Tokyo, New York, Santorini). Ensure realistic pricing ($200-$1000) and high ratings.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: hotelSchema
        }
      }
    });

    const data = JSON.parse(response.text || "[]");
    // Enrich with placeholder images since AI doesn't return real image URLs reliably for this demo
    return data.map((hotel: any, index: number) => ({
      ...hotel,
      imageUrl: `https://picsum.photos/seed/${hotel.id || index}/800/600`
    }));
  } catch (error) {
    console.error("Error fetching featured hotels:", error);
    return [];
  }
};

export const searchHotels = async (query: string): Promise<Hotel[]> => {
  try {
    const prompt = `Generate 6 hotel listings for the search query: "${query}". Include a mix of luxury and boutique options. Ensure data follows the schema exactly.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: hotelSchema
        }
      }
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((hotel: any, index: number) => ({
      ...hotel,
      imageUrl: `https://picsum.photos/seed/${hotel.id || index + 100}/800/600`
    }));
  } catch (error) {
    console.error("Error searching hotels:", error);
    return [];
  }
};
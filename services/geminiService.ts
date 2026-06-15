
const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY;
let geminiDisabled = false;
const SchemaType = {
  ARRAY: "ARRAY",
  OBJECT: "OBJECT",
  STRING: "STRING",
  NUMBER: "NUMBER"
} as const;

export interface Suggestion {
  name: string;
  type: 'City' | 'Airport' | 'Station' | 'Landmark';
}

export async function getRouteAdvice(from: string, to: string) {
  const ai = await getGeminiClient();
  if (!ai) {
    return {
      text: "Route advice is unavailable until Gemini is configured.",
      sources: []
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide travel advice for a road trip from ${from} to ${to} in India. Include estimated distance, shortest duration via National Highways, and any toll information. Also suggest 2-3 popular sightseeing spots if it's a tourist route.`,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean) || [];

    return {
      text: response.text || "Advice currently unavailable.",
      sources: sources
    };
  } catch (error) {
    handleGeminiError("Route advice unavailable", error);
    return {
      text: "Distance estimation unavailable. Standard rates apply.",
      sources: []
    };
  }
}

export async function getLocationSuggestions(query: string): Promise<Suggestion[]> {
  if (!query || query.length < 2) return [];
  const ai = await getGeminiClient();
  if (!ai) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Find 5 relevant Indian locations (Cities, Airports, Railway Stations, or Landmarks) matching: "${query}". 
      Return only a JSON array of objects with keys: "name" and "type". 
      "type" must be one of: "City", "Airport", "Station", "Landmark".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.ARRAY,
          items: { 
            type: SchemaType.OBJECT,
            properties: {
              name: { type: SchemaType.STRING },
              type: { type: SchemaType.STRING }
            },
            required: ["name", "type"]
          }
        } as any
      }
    });
    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr.trim());
  } catch (error) {
    handleGeminiError("Location suggestions unavailable", error);
    return [];
  }
}

export async function getMockQuotes(from: string, to: string, vehicle: string, tripType: string, itinerary?: string) {
  const ai = await getGeminiClient();
  if (!ai) {
    return getFallbackQuotes(vehicle);
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 5 realistic transport rental quotes for a ${tripType} trip from ${from} to ${to} for a ${vehicle}. 
      Itinerary details: ${itinerary || 'Direct trip'}. 
      Prices should be in INR. 
      Include a list of "inclusions" (e.g., Driver Allowance, Fuel, Parking). Return as JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              transporterName: { type: SchemaType.STRING },
              price: { type: SchemaType.NUMBER },
              vehicleModel: { type: SchemaType.STRING },
              extraKmCharge: { type: SchemaType.NUMBER },
              extraHrCharge: { type: SchemaType.NUMBER },
              rating: { type: SchemaType.NUMBER },
              inclusions: { 
                type: SchemaType.ARRAY,
                items: { type: SchemaType.STRING }
              }
            },
            required: ["transporterName", "price", "vehicleModel", "extraKmCharge", "extraHrCharge", "rating", "inclusions"]
          }
        } as any
      }
    });
    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr.trim());
  } catch (error) {
    handleGeminiError("Quote generation unavailable", error);
    return getFallbackQuotes(vehicle);
  }
}

async function getGeminiClient() {
  if (!API_KEY || geminiDisabled) return null;
  const { GoogleGenAI } = await import("@google/genai");
  return new GoogleGenAI({ apiKey: API_KEY });
}

function handleGeminiError(context: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (message.includes("API key not valid") || message.includes("API_KEY_INVALID")) {
    geminiDisabled = true;
  }
  console.warn(`${context}. Falling back without Gemini.`);
}

function getFallbackQuotes(vehicle: string) {
  return [
    {
      transporterName: "SastaTour Verified Fleet",
      price: 2499,
      vehicleModel: vehicle,
      extraKmCharge: 16,
      extraHrCharge: 150,
      rating: 4.7,
      inclusions: ["Driver Allowance", "Fuel Estimate", "Basic Support"]
    },
    {
      transporterName: "Kolkata Travel Partner",
      price: 2899,
      vehicleModel: vehicle,
      extraKmCharge: 18,
      extraHrCharge: 180,
      rating: 4.8,
      inclusions: ["Driver Allowance", "Fuel Estimate", "Trip Tracking"]
    }
  ];
}

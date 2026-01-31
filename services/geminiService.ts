
import { GoogleGenAI, Type } from "@google/genai";
import { TripPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTripPlan = async (city: string, days: number, preferences: string): Promise<TripPlan> => {
  const prompt = `Generate a safe and optimized travel itinerary for ${city} for ${days} days. 
  Preferences: ${preferences}. 
  Include:
  1. A city-center coordinate (lat/lng).
  2. 3 Suggested Hotels (Budget, Mid-range, Premium) with coordinates.
  3. For EACH day:
     - 3-4 POIs with coordinates and safety scores.
     - 2-3 Suggested Restaurants nearby with coordinates.
     - A concise 'roadmapSummary'.
     - An estimated 'crowdStatus' (Low/Medium/High) for the day's route.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          city: { type: Type.STRING },
          cityCoords: {
            type: Type.OBJECT,
            properties: {
              lat: { type: Type.NUMBER },
              lng: { type: Type.NUMBER }
            }
          },
          totalDays: { type: Type.NUMBER },
          routeSummary: { type: Type.STRING },
          suggestedHotels: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                priceRange: { type: Type.STRING },
                category: { type: Type.STRING },
                distanceToCenter: { type: Type.STRING },
                safetyTag: { type: Type.STRING },
                coords: {
                  type: Type.OBJECT,
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER }
                  }
                }
              }
            }
          },
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                roadmapSummary: { type: Type.STRING },
                crowdStatus: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
                locations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      placeName: { type: Type.STRING },
                      bestTime: { type: Type.STRING },
                      duration: { type: Type.STRING },
                      safetyRating: { type: Type.STRING },
                      activity: { type: Type.STRING },
                      safetyScore: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
                      coords: {
                        type: Type.OBJECT,
                        properties: {
                          lat: { type: Type.NUMBER },
                          lng: { type: Type.NUMBER }
                        }
                      }
                    }
                  }
                },
                suggestedRestaurants: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      cuisine: { type: Type.STRING },
                      type: { type: Type.STRING, enum: ['Veg', 'Non-Veg', 'Local'] },
                      priceCategory: { type: Type.STRING, enum: ['Budget', 'Mid-range', 'Premium'] },
                      distance: { type: Type.STRING },
                      rating: { type: Type.NUMBER },
                      verified: { type: Type.BOOLEAN },
                      coords: {
                        type: Type.OBJECT,
                        properties: {
                          lat: { type: Type.NUMBER },
                          lng: { type: Type.NUMBER }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        required: ["city", "cityCoords", "totalDays", "routeSummary", "itinerary", "suggestedHotels"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return data;
  } catch (e) {
    throw new Error("Failed to parse itinerary. Please try again.");
  }
};

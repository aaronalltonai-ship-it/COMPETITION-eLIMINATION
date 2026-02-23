import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Competitor {
  name: string;
  website: string;
  address: string;
  latitude: number;
  longitude: number;
  rankingAnalysis: string;
  estimatedRank: number;
  topKeywords: string[];
  beatStrategy: string;
}

export interface AnalysisResult {
  competitors: Competitor[];
  overallStrategy: string;
  userLocation: {
    latitude: number;
    longitude: number;
  };
  userRanking: {
    estimatedRank: number;
    topKeywords: string[];
    rankingAnalysis: string;
  };
}

export async function analyzeCompetition(
  businessName: string,
  website: string,
  industry: string,
  location: string
): Promise<AnalysisResult> {
  const prompt = `
    I am a business owner of "${businessName}".
    My website is: ${website || "Not provided"}.
    My industry is: ${industry}.
    My location is: ${location}.

    Please perform a competitive analysis for my business.
    1. Find the top 5 local or direct competitors for my business in this location.
    2. For each competitor, provide their name, website URL, physical address, and exact latitude and longitude coordinates.
    3. Analyze how their website and online presence rank against mine (or generally in the industry if my website is not provided). Provide their exact estimated search ranking position (e.g., 1, 2, 3) and the exact top keywords they are ranking for.
    4. Provide an EXACT, step-by-step strategy plan on how I can beat them. Do not give generic advice like "Use specialized AI SEO strategies". Instead, provide specific, actionable steps (e.g., "1. Create a landing page targeting 'AI software development in [location]'. 2. Run Google Ads on the keyword 'competitor alternatives'. 3. Publish 3 case studies showing ROI."). If my website is provided, analyze my domain and branding (e.g., if my domain is 'illcoai.com', lean into the 'AI-First' branding to appear more modern and specialized than a general software house).
    5. Provide an exact, comprehensive overall strategy plan to dominate this local market, broken down into actionable phases. Leverage my specific branding and industry niche.
    6. Estimate the latitude and longitude of my location based on the provided address/city.
    7. Analyze my own business's local ranking. Provide my estimated search ranking position (e.g., 1, 2, 3) and the exact top keywords I am currently ranking for (or what I should target if I don't rank yet). Provide a brief analysis of my current local presence.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          competitors: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Competitor's business name" },
                website: { type: Type.STRING, description: "Competitor's website URL" },
                address: { type: Type.STRING, description: "Competitor's physical address" },
                latitude: { type: Type.NUMBER, description: "Latitude coordinate" },
                longitude: { type: Type.NUMBER, description: "Longitude coordinate" },
                rankingAnalysis: { type: Type.STRING, description: "How they rank against my business/website" },
                estimatedRank: { type: Type.NUMBER, description: "Estimated search ranking position (e.g., 1, 2, 3)" },
                topKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exact top keywords they are ranking for" },
                beatStrategy: { type: Type.STRING, description: "Exact, step-by-step strategy plan to beat this specific competitor. Must be highly specific and actionable, not generic advice." },
              },
              required: ["name", "website", "address", "latitude", "longitude", "rankingAnalysis", "estimatedRank", "topKeywords", "beatStrategy"],
            },
          },
          overallStrategy: {
            type: Type.STRING,
            description: "Exact, comprehensive overall strategy plan to dominate the local market, broken down into actionable phases.",
          },
          userLocation: {
            type: Type.OBJECT,
            properties: {
              latitude: { type: Type.NUMBER, description: "Estimated latitude of the user's location" },
              longitude: { type: Type.NUMBER, description: "Estimated longitude of the user's location" },
            },
            required: ["latitude", "longitude"],
          },
          userRanking: {
            type: Type.OBJECT,
            properties: {
              estimatedRank: { type: Type.NUMBER, description: "Estimated search ranking position of the user's business (e.g., 1, 2, 3)" },
              topKeywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Exact top keywords the user is ranking for (or should target)" },
              rankingAnalysis: { type: Type.STRING, description: "Analysis of the user's current local presence" },
            },
            required: ["estimatedRank", "topKeywords", "rankingAnalysis"],
          },
        },
        required: ["competitors", "overallStrategy", "userLocation", "userRanking"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate analysis.");
  }

  return JSON.parse(text) as AnalysisResult;
}

export async function adjustStrategy(
  currentPlan: string,
  adjustmentRequest: string
): Promise<string> {
  const prompt = `
    Here is my current overall market strategy:
    ${currentPlan}

    I want to adjust this plan based on the following request:
    "${adjustmentRequest}"

    Please provide the updated, exact, comprehensive overall strategy plan, incorporating these adjustments. Do not provide generic advice. Be highly specific and actionable.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text || currentPlan;
}

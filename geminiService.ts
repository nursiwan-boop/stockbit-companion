
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeStock = async (ticker: string, profile: string) => {
  const prompt = `
    Analyze Indonesian stock ticker ${ticker} for a user with a ${profile} profile.
    
    Use the following rules:
    1. If Investor: Focus on long term, revenue growth, net income stability, and debt levels.
    2. If Trader: Focus on price momentum and volume.
    3. Evaluation criteria (Macro -> Sector -> Micro):
       - Macro: Current BI Rate, Inflation, Rupiah status.
       - Sector: Is the sector currently favored?
       - Micro: PER, PBV, ROE (Target ROE > 10-15%).
    
    Return the analysis in a professional Indonesian language format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const getTopRecommendations = async (capital: number, profile: string, riskTolerance: number) => {
  const prompt = `
    Rekomendasikan 3-5 saham Indonesia (IHSG) terbaik saat ini untuk profil ${profile}.
    User memiliki modal Rp ${capital.toLocaleString('id-ID')} dan toleransi risiko ${riskTolerance}%.
    
    Ketentuan:
    1. Pastikan saham memiliki fundamental kuat (Blue chip atau Second liner sehat).
    2. Sesuaikan dengan kondisi makro ekonomi Indonesia terbaru.
    3. Berikan rencana pembelian: Harga Beli (Entry), Target Profit (TP), dan Stop Loss (SL).
    4. Hitung alokasi lot berdasarkan modal user (1 lot = 100 lembar).
    
    Format output harus dalam JSON array of objects.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            ticker: { type: Type.STRING },
            reason: { type: Type.STRING },
            entryPrice: { type: Type.NUMBER },
            targetProfit: { type: Type.NUMBER },
            stopLoss: { type: Type.NUMBER },
            recommendedLots: { type: Type.NUMBER },
            riskRewardRatio: { type: Type.STRING }
          },
          required: ["ticker", "reason", "entryPrice", "targetProfit", "stopLoss", "recommendedLots", "riskRewardRatio"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const getMacroUpdate = async () => {
  const prompt = `
    Berikan update kondisi ekonomi makro Indonesia terbaru saat ini.
    Fokus pada:
    1. BI Rate (Suku Bunga)
    2. Inflasi
    3. Nilai tukar Rupiah terhadap USD
    4. Pertumbuhan GDP
    
    Jelaskan implikasinya terhadap pasar saham (Sektor mana yang diuntungkan/dirugikan).
    Format dalam JSON.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          biRateStatus: { type: Type.STRING },
          inflationStatus: { type: Type.STRING },
          rupiahStatus: { type: Type.STRING },
          recommendedSectors: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["summary", "biRateStatus", "inflationStatus", "rupiahStatus", "recommendedSectors"]
      }
    }
  });

  return JSON.parse(response.text);
};

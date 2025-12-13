import { GoogleGenAI, Type } from "@google/genai";
import { Athlete, DayPlan } from "../types";

// --- EXISTING EXTRACTION LOGIC ---

const SYSTEM_INSTRUCTION_EXTRACT = `
You are an expert data extraction assistant. Your job is to analyze data containing gym member information and extract structured JSON.
The input will be either an image of a spreadsheet or a raw text dump from an Excel file.
Extract all visible rows into a strictly typed JSON array.
If a field is empty, use an empty string.
Translate Persian headers to English keys: name, gender, age, height, weight, injuries, target, phone.
`;

const RESPONSE_SCHEMA_EXTRACT = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      gender: { type: Type.STRING },
      age: { type: Type.NUMBER },
      height: { type: Type.NUMBER },
      weight: { type: Type.NUMBER },
      injuries: { type: Type.STRING },
      target: { type: Type.STRING },
      phone: { type: Type.STRING },
    },
    required: ["name"],
  },
};

export const extractDataFromImage = async (base64Image: string, mimeType: string = "image/png"): Promise<Athlete[]> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: mimeType, data: base64Image } },
          { text: "Extract table data. Return JSON array of athletes." },
        ],
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_EXTRACT,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA_EXTRACT,
      },
    });

    if (response.text) return JSON.parse(response.text) as Athlete[];
    return [];
  } catch (error) {
    console.error("AI Extraction Error:", error);
    throw error;
  }
};

export const extractDataFromExcel = async (rawData: any[]): Promise<Athlete[]> => {
  try {
    if (!rawData || rawData.length === 0) return [];

    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key is missing");
    
    const headers = Object.keys(rawData[0]);
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Map these headers: ${JSON.stringify(headers)} to these keys:
      name, gender, age, height, weight, injuries, target, phone.
      Return JSON object mapping standard keys to your headers.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts: [{ text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                gender: { type: Type.STRING },
                age: { type: Type.STRING },
                height: { type: Type.STRING },
                weight: { type: Type.STRING },
                injuries: { type: Type.STRING },
                target: { type: Type.STRING },
                phone: { type: Type.STRING },
            }
        },
      },
    });

    const mapping = JSON.parse(response.text || "{}");
    
    const athletes: Athlete[] = rawData.map((row: any) => ({
        name: row[mapping.name] || '',
        gender: row[mapping.gender] || '',
        age: Number(row[mapping.age]) || 0,
        height: Number(row[mapping.height]) || 0,
        weight: Number(row[mapping.weight]) || 0,
        injuries: row[mapping.injuries] || '',
        target: row[mapping.target] || '',
        phone: row[mapping.phone] || '',
    })).filter(a => a.name && String(a.name).trim().length > 0);

    return athletes;

  } catch (error) {
    console.error("AI Excel Extraction Error:", error);
    throw error;
  }
};

// --- NEW: GENERATE CUSTOM WORKOUT PLAN ---

export const createAIWorkoutPlan = async (athlete: Athlete): Promise<DayPlan[]> => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key is missing");

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Create a highly customized 3-day gym workout split (Day 1, Day 2, Day 3) for this athlete:
      - Name: ${athlete.name}
      - Gender: ${athlete.gender}
      - Age: ${athlete.age}
      - Target/Goal: ${athlete.target}
      - Injuries/Conditions: ${athlete.injuries || "None"} (IMPORTANT: Avoid exercises that aggravate these)
      
      Rules:
      1. Program must be scientifically sound for the goal.
      2. Include 6-8 exercises per day.
      3. For each exercise, provide:
         - Name (in Persian/Farsi)
         - Sets (e.g., "3 x 12")
         - Rest (e.g., "60 s")
         - Technique (e.g., "RP", "Drop Set", or leave empty)
         - VideoSearchQuery: A specific english search term for YouTube (e.g. "Dumbbell Bench Press technique")
      4. Return strictly valid JSON.
      5. Include a "Warm-up" item at the start and "Cool-down" at the end of each day.
    `;

    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                dayTitle: { type: Type.STRING, description: "Title in Farsi, e.g. روز اول - پایین تنه" },
                exercises: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            sets: { type: Type.STRING },
                            rest: { type: Type.STRING },
                            technique: { type: Type.STRING },
                            videoSearchQuery: { type: Type.STRING }
                        }
                    }
                }
            }
        }
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [{ text: prompt }] },
            config: {
                systemInstruction: "You are an elite strength and conditioning coach designed to create safe, effective programs.",
                responseMimeType: "application/json",
                responseSchema: schema
            }
        });

        const rawData = JSON.parse(response.text || "[]");

        // Post-process to add full YouTube URLs
        return rawData.map((day: any) => ({
            ...day,
            exercises: day.exercises.map((ex: any) => ({
                ...ex,
                videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.videoSearchQuery || ex.name)}`
            }))
        }));

    } catch (error) {
        console.error("Error generating workout:", error);
        // Fallback to static if AI fails
        return generateMockWorkout(athlete);
    }
};

// Fallback function
export const generateMockWorkout = (athlete: Athlete): DayPlan[] => {
    return [
        {
            dayTitle: "روز اول (General)",
            exercises: [
                { name: "گرم کردن", sets: "10 min", rest: "None", videoUrl: "https://youtube.com" },
                { name: "پرس سینه", sets: "3 x 12", rest: "60 s", videoUrl: "https://youtube.com" },
                { name: "سرد کردن", sets: "10 min", rest: "None", videoUrl: "https://youtube.com" }
            ]
        }
    ];
};
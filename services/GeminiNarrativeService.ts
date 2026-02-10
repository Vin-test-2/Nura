
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface NarrativeInput {
    goal: string;
    sleep_quality: number; // 1-5
    energy_level: number; // 1-5
    stress_level: number; // 1-5
    selected_focus_category?: string;
}

export class GeminiNarrativeService {

    static async generateGuidanceNarrative(
        userState: NarrativeInput,
        selectedActions: { title: string }[],
        contextType: 'onboarding' | 'daily_guidance' | 'reflection_summary'
    ): Promise<string | null> {
        
        if (!process.env.API_KEY) {
            console.warn("Gemini API Key missing - falling back to deterministic text.");
            return null;
        }

        try {
            const actionList = selectedActions.map(a => a.title).join(", ");
            
            const prompt = `
User Goal: ${userState.goal}

Current Signals:
Sleep: ${userState.sleep_quality}/5
Energy: ${userState.energy_level}/5
Stress: ${userState.stress_level}/5

Selected Actions:
${actionList}

Context:
${contextType}

Task:
Write a calm personalized explanation describing why these actions are useful today and how the user should approach them.
Limit to 100–140 words.
Do not provide medical advice.
`;

            const response = await ai.models.generateContent({
                model: 'gemini-3-pro-preview',
                contents: prompt,
                config: {
                    systemInstruction: "You are generating supportive behavioral guidance text for a health habit application.\nYou must:\n\navoid medical claims\navoid diagnoses\navoid clinical terminology\nmaintain calm supportive tone\nproduce concise actionable explanations\nalign strictly with the provided actions\ndo not invent new actions",
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            narrative_text: { type: Type.STRING }
                        }
                    }
                }
            });

            const json = JSON.parse(response.text || "{}");
            return json.narrative_text || null;

        } catch (error) {
            console.error("Gemini Narrative Generation Failed:", error);
            return null; // Fail gracefully to deterministic engine
        }
    }
}

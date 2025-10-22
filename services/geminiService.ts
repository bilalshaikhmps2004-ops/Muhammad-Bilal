import { GoogleGenAI, Type } from '@google/genai';
import type { Language, CommandAction } from '../types';

const commandSchema = {
    type: Type.OBJECT,
    properties: {
        action: {
            type: Type.STRING,
            enum: ['OPEN_APP', 'GET_TIME', 'SEARCH_WEB', 'GREETING', 'UNRECOGNIZED'],
            description: 'The classified action the user wants to perform.',
        },
        payload: {
            type: Type.OBJECT,
            properties: {
                appName: {
                    type: Type.STRING,
                    enum: ['notepad', 'chrome', 'calculator'],
                    description: 'The name of the app to open, if applicable.',
                },
                query: {
                    type: Type.STRING,
                    description: 'The search query, if applicable.',
                },
            },
            description: 'Data associated with the action.',
        },
        response: {
            type: Type.STRING,
            description: 'A natural, conversational response to speak back to the user in the original language of the prompt.',
        },
    },
    required: ['action', 'payload', 'response'],
};

export async function processCommand(text: string, language: Language): Promise<CommandAction> {
    if (!process.env.API_KEY) {
        console.error("API_KEY environment variable is not set. The application will not be able to function correctly.");
        throw new Error("API key is not configured. Please contact support.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const langInstruction = language === 'ur-PK' ? 'Urdu' : 'English';

    const systemInstruction = `You are "Bili", a bilingual voice assistant for a Windows PC.
    Your task is to analyze the user's command, classify it into one of the available actions, extract any relevant information, and generate a brief, natural response in the same language as the user's command (${langInstruction}).
    
    Available Actions:
    - OPEN_APP: Opens a specified application. Valid apps are "Notepad", "Chrome", "Calculator".
    - GET_TIME: Fetches the current time and/or date.
    - SEARCH_WEB: Performs a web search on Google.
    - GREETING: The user is just greeting or having a simple conversation.
    - UNRECOGNIZED: If the command does not fit any other category.

    Rules:
    1. Respond ONLY in the specified JSON format with the schema provided.
    2. The 'response' field in the JSON MUST be in ${langInstruction}.
    3. Be conversational and friendly in your response. For example, if asked to open Notepad, respond with something like "Opening Notepad for you." or in Urdu "جی، نوٹ پیڈ کھول رہی ہوں۔".
    4. If a command is unclear or unrecognized, create a polite response saying you don't understand and ask them to try again.
    5. For web searches, extract the core topic to search for.
    6. For greetings like "Hello", "How are you", or their Urdu equivalents, classify as GREETING and provide a friendly reply.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ parts: [{ text }] }],
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: commandSchema,
                temperature: 0.5,
            },
        });

        const jsonResponse = response.text.trim();
        const parsedJson = JSON.parse(jsonResponse);

        // Basic validation
        if (parsedJson.action && parsedJson.response) {
            return parsedJson as CommandAction;
        } else {
            throw new Error("Invalid JSON structure from Gemini");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to process command with Gemini.");
    }
}
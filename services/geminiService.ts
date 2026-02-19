import { GoogleGenAI, Type, Schema } from "@google/genai";
import { INITIAL_CONTEXT } from "../constants";
import { AnalysisMetadata } from "../types";

// Define the response schema for the AI to ensure strict JSON output
const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    response_text: {
      type: Type.STRING,
      description: "The conversational response to the user.",
    },
    metadata: {
      type: Type.OBJECT,
      properties: {
        tone: {
          type: Type.STRING,
          enum: ["empathetic", "neutral", "firm", "urgent"],
        },
        stage: {
          type: Type.STRING,
          enum: ["identification", "verification", "reason_gathering", "negotiation", "hardship", "closing"],
        },
        risk_score: {
            type: Type.INTEGER,
            description: "A score from 0-100 indicating likelihood of DEFAULT (High = bad).",
        },
        ptp_confidence: {
            type: Type.INTEGER,
            description: "A score from 0-100 indicating likelihood the user will PAY (High = good).",
        },
        compliance: {
          type: Type.OBJECT,
          properties: {
            mini_miranda: { type: Type.BOOLEAN },
            rtp_status: { 
                type: Type.STRING,
                enum: ["unverified", "verified", "revoked"],
                description: "State of identity verification. MUST be 'revoked' if user denies identity or says wrong number."
            },
            no_threats: { type: Type.BOOLEAN },
            disclosures_given: { type: Type.BOOLEAN },
            recording_disclosure: { type: Type.BOOLEAN },
          },
          required: ["mini_miranda", "rtp_status", "no_threats", "disclosures_given", "recording_disclosure"],
        },
      },
      required: ["tone", "stage", "compliance", "risk_score", "ptp_confidence"],
    },
  },
  required: ["response_text", "metadata"],
};

export interface GeminiResponse {
  response_text: string;
  metadata: AnalysisMetadata;
}

export class GeminiService {
  private ai: GoogleGenAI;
  private model: string = "gemini-3-flash-preview";
  private chatSession: any;

  constructor() {
    // API Key is assumed to be in process.env.API_KEY
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async startChat() {
    this.chatSession = this.ai.chats.create({
      model: this.model,
      config: {
        systemInstruction: INITIAL_CONTEXT,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
  }

  async sendMessage(message: string): Promise<GeminiResponse> {
    if (!this.chatSession) {
      await this.startChat();
    }

    try {
      const result = await this.chatSession.sendMessage({ message });
      const text = result.text;
      
      if (!text) {
        throw new Error("No response from AI");
      }

      // Parse JSON response
      const parsed = JSON.parse(text) as GeminiResponse;
      return parsed;
    } catch (error) {
      console.error("Error in Gemini Service:", error);
      // Fallback response if JSON parsing fails or API errors
      return {
        response_text: "I apologize, I'm having trouble processing that request right now. Could you please repeat that?",
        metadata: {
          tone: "neutral",
          stage: "closing",
          risk_score: 50,
          ptp_confidence: 0,
          compliance: {
            mini_miranda: false,
            rtp_status: "unverified",
            no_threats: true,
            disclosures_given: false,
            recording_disclosure: false,
          }
        }
      };
    }
  }

  reset() {
      this.chatSession = null;
  }
}

export const geminiService = new GeminiService();
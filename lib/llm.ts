import { GoogleGenAI } from "@google/genai";

let _client: GoogleGenAI | null = null;

export function getGenAI(): GoogleGenAI {
  if (_client) return _client;
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("Missing GEMINI_API_KEY environment variable");
  _client = new GoogleGenAI({ apiKey: key });
  return _client;
}

export const DEFAULT_MODEL = "gemini-2.0-flash";

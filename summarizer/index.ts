import { GoogleGenAI } from "@google/genai";

import { prompt } from "./prompt.ts"
import type Summary from "./interface.ts";
import { summarySchema } from "./schema.ts";
import { textToSummarize } from "./text.ts";

const genaiApikey = process.env.GEMINI_API_KEY as string;

async function main() {
  const ai = new GoogleGenAI({ apiKey: genaiApikey });

  const res = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    config: {
      responseMimeType: "application/json",
      responseSchema: summarySchema,
    },
    contents: [{
      role: "user",
      parts: [{ text: `${prompt} Text: """${textToSummarize}"""`.trim() }]
    }]
  });

  const jsonText = res.text as string;
  const data = JSON.parse(jsonText) as Summary;
  
  console.log("Title:", data.title);
  console.log("Sentiment:", data.sentiment);
  console.log("Word", data.word_count);
  console.log("Key points:");
  for (const key of data.key_points) console.log(" -", key);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
})
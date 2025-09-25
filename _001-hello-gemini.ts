import { GoogleGenAI } from "@google/genai";

const genaiApikey = process.env.GEMINI_API_KEY as string;

async function main() {
  const ai = new GoogleGenAI({ apiKey: genaiApikey });
  const res = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Say hello in a short line.",
  });
  console.log(res.text)
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
})
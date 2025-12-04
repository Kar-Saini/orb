import { GoogleGenerativeAI } from "@google/generative-ai";

const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);
console.log(process.env.GEMINI_API_KEY);
const model = gemini.getGenerativeModel({ model: "gemini-2.5-flash" });

async function getResponseStream(prompt: string) {
  const response = await model.generateContentStream({
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });
  return response;
}

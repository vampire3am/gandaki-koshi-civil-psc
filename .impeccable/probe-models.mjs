import dns from "node:dns";
dns.setDefaultResultOrder("ipv4first");
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
for (const m of ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.8-flash", "gemini-3.1-flash-lite"]) {
  const t0 = Date.now();
  try {
    const r = await ai.models.generateContent({
      model: m,
      contents: "Return JSON {\"ok\":true,\"note\":\"Civil PSC\"}",
      config: { responseMimeType: "application/json", temperature: 0.2 }
    });
    console.log(m, "-> OK in", Date.now() - t0, "ms:", r.text.trim());
  } catch (e) {
    console.log(m, "-> ERR in", Date.now() - t0, "ms:", e.message.slice(0, 120));
  }
}

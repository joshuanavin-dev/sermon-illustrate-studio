import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Optional church passcode check (set CHURCH_ACCESS_CODE in Vercel to enable)
  if (process.env.CHURCH_ACCESS_CODE) {
    const providedCode = req.headers["x-access-code"];
    if (providedCode !== process.env.CHURCH_ACCESS_CODE) {
      return res.status(401).json({ error: "Invalid or missing church access code." });
    }
  }

  try {
    const { sermonNotes, language, ageGroup } = req.body;
    if (!sermonNotes || !sermonNotes.trim()) {
      return res.status(400).json({ error: "Sermon notes are required." });
    }

    const includeQuestions = ageGroup && ageGroup !== "N/A";

    const prompt = `You are a sermon infographic editor. Analyze the sermon notes below and extract a structured 4-point visual summary translated accurately into ${language || "English"}.
Preserve the speaker's exact phrasing and scripture quotes wherever possible (translated naturally into ${language || "English"} if not English).
${
  includeQuestions
    ? `Also generate 4 thoughtful, practical small-group discussion questions tailored specifically for "${ageGroup}" in ${language || "English"}, rooted in the sermon's scriptures and key points.`
    : "Set discussionQuestions to an empty array."
}

Sermon Notes:
${sermonNotes}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            speaker: { type: Type.STRING },
            primaryScripture: { type: Type.STRING },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  scripture: { type: Type.STRING },
                  quotes: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ["heading", "quotes"],
              },
            },
            discussionTitle: { type: Type.STRING },
            discussionQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  scriptureHook: { type: Type.STRING },
                  followUpPrompt: { type: Type.STRING },
                },
                required: ["question", "followUpPrompt"],
              },
            },
          },
          required: ["title", "speaker", "sections"],
        },
      },
    });

    const parsed = JSON.parse(response.text);
    return res.status(200).json(parsed);
  } catch (err) {
    console.error("Extract API Error:", err);
    return res.status(500).json({ error: err.message || "Failed to process sermon notes." });
  }
}
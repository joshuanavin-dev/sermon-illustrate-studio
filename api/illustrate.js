import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const rateMap = new Map();
function isRateLimited(ip, limit = 25) {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const entry = rateMap.get(ip) || { count: 0, start: now };
  if (now - entry.start > windowMs) {
    entry.count = 1;
    entry.start = now;
  } else {
    entry.count += 1;
  }
  rateMap.set(ip, entry);
  return entry.count > limit;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const clientIp = req.headers["x-forwarded-for"]?.split(",")[0] || "unknown";
  if (isRateLimited(clientIp, 25)) {
    return res.status(429).json({ error: "Hourly image generation limit reached. Please try again later." });
  }

  if (process.env.CHURCH_ACCESS_CODE) {
    const providedCode = req.headers["x-access-code"];
    if (providedCode !== process.env.CHURCH_ACCESS_CODE) {
      return res.status(401).json({ error: "Invalid or missing church access code." });
    }
  }

  try {
    const { prompt, slideBase64, slideMimeType } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const parts = [];
    if (slideBase64 && slideMimeType) {
      parts.push({
        inlineData: {
          data: slideBase64,
          mimeType: slideMimeType,
        },
      });
    }
    parts.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-image",
      contents: [{ role: "user", parts }],
      config: {
        responseModalities: ["IMAGE"],
        imageConfig: {
          aspectRatio: "2:3",
          imageSize: "2K",
        },
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(
      (p) => p.inlineData
    );

    if (!imagePart?.inlineData?.data) {
      return res.status(502).json({ error: "No image returned from model." });
    }

    return res.status(200).json({
      imageBase64: imagePart.inlineData.data,
      mimeType: imagePart.inlineData.mimeType || "image/png",
    });
  } catch (err) {
    console.error("Illustrate API Error:", err);
    return res.status(500).json({ error: err.message || "Image generation failed." });
  }
}

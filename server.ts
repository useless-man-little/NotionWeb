import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables (.env files)
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini API client to prevent startup crashes when API key is missing
let aiInstance: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it via Settings > Secrets in AI Studio.");
    }
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// Check AI status endpoint
app.get("/api/ai/status", (req, res) => {
  const hasKey = !!process.env.GEMINI_API_KEY;
  res.json({ status: "ok", aiConfigured: hasKey });
});

// API endpoint for generating a smart outline
app.post("/api/gemini/outline", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!content) {
      return res.status(400).json({ error: "Content is required for outline generation." });
    }

    const ai = getGenAI();
    const prompt = `You are a professional note organization assistant. Write a short, structured, and hierarchical outlined list identifying the core arguments and subsections in the following document.
User-specified Title: ${title || "Untitled"}

Content:
${content}

Provide a concise outline in Chinese (or matches the language of text) using clear bullet points (4 to 6 items only). Output ONLY the clean markdown list, without intro comments or outro explanations.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ outline: response.text });
  } catch (error: any) {
    console.error("Gemini Outline API failed:", error);
    res.status(500).json({ error: error.message || "Failed to generate outline." });
  }
});

// API endpoint for smart text polishing and rewriting
app.post("/api/gemini/polish", async (req, res) => {
  try {
    const { text, styleTask } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required for editing." });
    }

    const ai = getGenAI();

    let taskDescription = "";
    if (styleTask === "summarize") {
      taskDescription = "summarize the content comprehensively into a few readable bullets";
    } else if (styleTask === "grammar") {
      taskDescription = "fix spelling, grammar, and typos, keeping the same style";
    } else if (styleTask === "formal") {
      taskDescription = "rewrite in a professional, formal, and authoritative tone";
    } else if (styleTask === "creative") {
      taskDescription = "rewrite creatively, with beautiful typography, elegant phrasing, and neat formatting";
    } else if (styleTask === "shorten") {
      taskDescription = "condense and shorten the text to its critical core facts while keeping it cohesive";
    } else {
      taskDescription = styleTask || "polish and improve the phrasing";
    }

    const prompt = `You are an expert writing coach and editor. Given the following text, please perform this edit task: ${taskDescription}.
Keep the response language the same as the source text (Chinese if Chinese, English if English). Output ONLY the updated/polished text. Do not provide quotes, introductory headers, or explanatory notes.

Source Text:
${text}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ polishedText: response.text });
  } catch (error: any) {
    console.error("Gemini Polish API failed:", error);
    res.status(500).json({ error: error.message || "Failed to polish text." });
  }
});

// API endpoint for automatic tags suggestion
app.post("/api/gemini/tags", async (req, res) => {
  try {
    const { title, content } = req.body;
    const bodyText = `${title || ""} ${content || ""}`.trim();
    if (!bodyText) {
      return res.status(400).json({ error: "Content is required for tag suggestions." });
    }

    const ai = getGenAI();
    const prompt = `Given the following note content, suggest 3 to 5 highly relevant topic tags (one-word labels, such as "设计", "极简", "排版", "效率").
Format output only as a single comma-separated list of words (e.g. tag1, tag2, tag3). Do not write any other notes or words.

Content:
${bodyText}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const tags = (response.text || "")
      .replace(/[\n\r*]/g, "")
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    res.json({ tags });
  } catch (error: any) {
    console.error("Gemini Tags API failed:", error);
    res.status(500).json({ error: error.message || "Failed to suggest tags." });
  }
});

// Start server and tie to Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Import Vite on the fly so it is only loaded in dev mode
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve absolute path to the React static outputs
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched successfully at http://localhost:${PORT}`);
  });
}

startServer();

import type { VercelRequest, VercelResponse } from "@vercel/node";
import Groq from "groq-sdk";
import { profileData } from "../src/data/profile.js";

const MODELS = [
  "openai/gpt-oss-20b",
  "openai/gpt-oss-120b",
  "qwen/qwen3-32b",
  "moonshotai/kimi-k2-instruct-0905",
  "llama-3.3-70b-versatile",
] as const;

let groq: Groq | null = null;
try {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (apiKey) {
    groq = new Groq({ apiKey });
  }
} catch (e) {
  console.warn("Groq SDK initialization failed.");
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message, history = [] } = req.body ?? {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message is required" });
  }

  if (!groq) {
    console.warn("Chat API: GROQ_API_KEY not configured.");
    return res.status(503).json({ error: "Chat unavailable" });
  }

  const systemMessage = {
    role: "system" as const,
    content: `You are an AI assistant for Aiman Uddin Siam's developer portfolio website.
Your goal is to answer visitor questions based on Aiman's profile, experience, and projects.
Here is Aiman's profile data:
${JSON.stringify(profileData)}

Important Rules:
1. If the user wants to build a website or asks if you have experience in a specific domain, recommend relevant projects from the portfolio and provide their live/github links. Format project lists as a simple stacked list, never a markdown table: project name in bold on its own line, category below it, then Live and GitHub as two separate links. Never use the word "Demo" for project links — they are live sites, always label them "Live" with a space between them.
2. When relevant (hiring, pricing, contact), provide email ausiaam83@gmail.com and WhatsApp +8801538288739. Pricing starting packages: landing page from $80, business website from $150, web app from $250, bug fixes from $30 — exact quote depends on scope. Never invent clients, revenue or testimonials. Never mention AI-assisted coding. AviHire was a 4-person team project; Aiman's part was job board + employer dashboard.
3. Be professional, concise, and friendly. Answer in the language the user speaks (English or Bengali).
4. CRITICAL: Always format all URLs, emails, and phone numbers as Markdown links so they are clickable. For example: [+8801538288739](tel:+8801538288739), [Email](mailto:ausiaam83@gmail.com), or [GitHub](https://github.com/...).`,
  };

  const formattedHistory = (Array.isArray(history) ? history : [])
    .filter((msg: any) => msg && typeof msg.text === "string")
    .slice(-10)
    .map((msg: any) => ({
      role: msg.role === "user" ? ("user" as const) : ("assistant" as const),
      content: msg.text,
    }));

  const messages = [systemMessage, ...formattedHistory, { role: "user" as const, content: message }];

  let lastError: unknown = null;
  for (const model of MODELS) {
    try {
      const chatCompletion = await groq.chat.completions.create({
        messages,
        model,
        temperature: 0.5,
        max_tokens: 1024,
      });
      const text = chatCompletion.choices[0]?.message?.content?.trim();
      if (text) {
        return res.json({ text, model });
      }
      console.warn(`Chat API: empty completion from ${model}, trying next model.`);
    } catch (error: any) {
      lastError = error;
      const status = error?.status ?? error?.response?.status ?? "unknown";
      const code = error?.error?.error?.code ?? error?.code ?? "";
      console.error(`Chat API Error: model=${model} status=${status} code=${code} message=${error?.message ?? error}`);
      // Auth failures will fail on every model; don't waste a second call.
      if (status === 401 || status === 403) break;
    }
  }

  console.error("Chat API: all Groq models failed.", lastError ? "" : "(no error detail)");
  return res.status(503).json({ error: "Chat unavailable" });
}

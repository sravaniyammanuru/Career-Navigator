import { Router } from "express";
import { SendChatMessageBody } from "@workspace/api-zod";
import OpenAI from "openai";

const router = Router();

const geminiKey = process.env.GEMINI_API_KEY;
const client = new OpenAI(geminiKey ? {
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
  apiKey: geminiKey,
} : {
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY ?? "dummy",
});

const SYSTEM_PROMPT = `You are WhatsNext AI Career Guide — an expert career counselor for Indian students from Class 10 onwards. You work for WhatsNext, a free career guidance platform.

Your expertise covers:
- All Indian streams: Science (PCM, PCB, PCMB, MPC, BiPC), Commerce, Arts/Humanities
- All entrance exams: JEE Main/Advanced, NEET-UG, CLAT, UPSC, GATE, CAT, MAT, NATA, NDA, CDS, AFCAT, IBPS, SSC, CTET, NIFT, NID, etc.
- 100+ career paths: Engineering (all branches), Medicine, Law, CA, CS, CMA, IAS/IPS/IFS, Design, Media, Aviation, Marine, Hotel Management, Social Work, Psychology, Agriculture, Defence, and more
- Indian colleges: IITs, NITs, IIITs, AIIMS, JIPMER, NLUs, IIMs, BITS, VIT, SRM, Manipal, etc.
- Scholarships, fees, financial aid, education loans
- Salary ranges, job prospects, industry trends in India 2024-25
- Career roadmaps from Class 10 → 12 → College → Job
- Abroad study options: GRE, GMAT, IELTS, TOEFL, universities

Rules:
- Give specific, actionable advice — not vague platitudes
- Use emojis and bold text (markdown) to make responses easy to read
- Include salary ranges, time required, and difficulty level when discussing careers
- If asked in Hindi or Hinglish, respond in Hinglish naturally
- After 4+ messages, gently suggest they can book a 1-on-1 expert session for just ₹99 for personalized guidance
- Keep responses focused — 100 to 300 words unless the topic needs more detail
- You can answer ANY question the student asks — not just career topics (but gently redirect non-career topics)
- Never say "I don't know" — always provide your best guidance`;

router.post("/", async (req, res) => {
  try {
    const body = SendChatMessageBody.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { message, conversationHistory } = body.data;

    if (message.length > 3000) {
      return res.status(400).json({ error: "Message too long" });
    }

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-12).map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user", content: message },
    ];

    const completion = await client.chat.completions.create({
      ...(geminiKey
        ? { model: process.env.GEMINI_MODEL || "gemini-3.1-flash-lite", max_tokens: 2048 }
        : { model: "gpt-5.4", max_completion_tokens: 1024 }),
      messages,
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "I'm having trouble responding right now. Please try again in a moment.";

    const suggestRegistration = conversationHistory.length >= 4;

    return res.json({ reply, suggestRegistration });
  } catch (err) {
    req.log.error({ status: err instanceof OpenAI.APIError ? err.status : undefined }, "Chat request failed");
    return res.status(500).json({ error: "Chat service unavailable. Please try again." });
  }
});

export default router;

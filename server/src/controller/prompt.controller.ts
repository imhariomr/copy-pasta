import { Request, Response } from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function extractData(req: Request, res: Response) {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    res.status(200).json({
      message: response?.choices?.[0]?.message?.content || "No response from LLM",
    });
  } catch (err) {
    console.error("Error sending prompt to Groq:", err);
    res.status(500).json({ error: "Failed to process prompt" });
  }
}

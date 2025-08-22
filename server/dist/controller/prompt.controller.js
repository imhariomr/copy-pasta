"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractData = extractData;
const dotenv_1 = __importDefault(require("dotenv"));
const groq_sdk_1 = __importDefault(require("groq-sdk"));
dotenv_1.default.config();
const groq = new groq_sdk_1.default({ apiKey: process.env.GROQ_API_KEY });
async function extractData(req, res) {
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
    }
    catch (err) {
        console.error("Error sending prompt to Groq:", err);
        res.status(500).json({ error: "Failed to process prompt" });
    }
}
//# sourceMappingURL=prompt.controller.js.map
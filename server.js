import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const hasApiKey = !!process.env.OPENAI_API_KEY;

let openai = null;
if (hasApiKey) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

app.post("/chat", async (req, res) => {
  const { message, history } = req.body;

  // $0 MODE (Required by assignment)
  if (!hasApiKey) {
    const mockData = JSON.parse(
      fs.readFileSync("./mockResponse.json", "utf-8")
    );

    return res.json({
      reply: mockData.reply,
      mode: "mock",
    });
  }

  try {
    // Build conversation context
    const conversation = [
      ...history,
      { role: "user", content: message }
    ];

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: conversation
    });

    return res.json({
      reply: response.output_text,
      mode: "api",
    });

  } catch (error) {
    console.error("OpenAI Error:", error.message);

    // Fallback safety (still works if quota fails)
    const mockData = JSON.parse(
      fs.readFileSync("./mockResponse.json", "utf-8")
    );

    return res.json({
      reply: mockData.reply + " (API failed, fallback mode)",
      mode: "fallback",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

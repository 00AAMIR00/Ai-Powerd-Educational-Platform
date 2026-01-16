// server.js
import express from "express";
import fetch from "node-fetch"; // npm install node-fetch
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cors());           // allow frontend to call backend
app.use(bodyParser.json());

const API_KEY = "AIzaSyDaSAnMyESQNoTzZbtcrUmV3ImbvQv-1VM"; // <-- Paste your key here
const MODEL_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash-latest:generateContent?key=" + API_KEY;

app.post("/api/ai-reply", async (req, res) => {
  const { question } = req.body;
  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          { role: "user", parts: [{ text: question }] }
        ],
        systemInstruction: {
          parts: [{ text: "You are Zoee, an expert AI tutor. Answer clearly, provide explanations, and be friendly." }]
        },
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 512
        }
      }),
    });

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't understand that.";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ reply: "Server error. Try again later." });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

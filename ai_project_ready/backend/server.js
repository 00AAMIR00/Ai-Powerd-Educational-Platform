import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  try {
    const { question } = req.body;

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",   // ✔ fastest + 100% reliable
        messages: [
          { role: "user", content: question }
        ],
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      return res.json({ reply: "Groq error: no content returned." });
    }

    res.json({ reply: data.choices[0].message.content });

  } catch (err) {
    res.json({ reply: "Groq backend error: " + err.message });
  }
});

app.listen(5000, () => {
  console.log("Groq Server running at http://localhost:5000");
});

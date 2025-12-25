const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const OPENROUTER_API_KEY = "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";

const styleGuides = {
  'inspirational': 'uplifting, motivational, and empowering',
  'sarcastic': 'witty, ironic, with Gen Z humor and self-deprecating vibes',
  'philosophical': 'deep, thought-provoking, existential',
  'gen-z': 'relatable, meme-worthy, casual slang, self-aware humor',
  'poetic': 'lyrical, metaphorical, beautiful imagery'
};

app.post('/generate-quote', async (req, res) => {
  try {
    const { mood, topic, style = 'inspirational', count = 3 } = req.body;

    const systemPrompt = `You are a creative quote generator specializing in creating viral, share-worthy quotes for social media. Your quotes should be:
- Original and memorable
- Perfect for Instagram/TikTok/Twitter
- ${styleGuides[style]}
- Between 10-30 words each
- Suitable for beautiful typography

IMPORTANT: Respond ONLY with valid JSON array format, no markdown, no code blocks.`;

    const userPrompt = `Generate ${count} unique quotes about "${mood}"${topic ? ` related to "${topic}"` : ''}.

Return as JSON array with this exact format:
[{"text": "quote text here", "author": "Creative Pseudonym or 'Unknown'"}]

Make each quote distinct in message and structure.`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://localhost:8080",
        "X-Title": "Quotes Generator",
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-exp:free",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        temperature: 0.9,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return res.status(429).json({ error: "Rate limit exceeded. Please try again in a moment." });
      }
      if (response.status === 402) {
        return res.status(402).json({ error: "AI credits exhausted. Please add credits to continue." });
      }
      const errorText = await response.text();
      console.error("OpenRouter API error:", response.status, errorText);
      throw new Error("Failed to generate quotes");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      throw new Error("No content in AI response");
    }

    // Parse the quotes from the response
    let quotes;
    try {
      // Clean the response - remove markdown code blocks if present
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.replace(/```json?\n?/g, '').replace(/```$/g, '').trim();
      }
      quotes = JSON.parse(cleanContent);
    } catch (parseError) {
      console.error("Failed to parse quotes:", content);
      // Fallback: try to extract quotes manually
      quotes = [{ text: content.substring(0, 200), author: "AI Generated" }];
    }

    res.json({ quotes });

  } catch (error) {
    console.error("generate-quote error:", error);
    res.status(500).json({ error: error.message || "Unknown error" });
  }
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
});

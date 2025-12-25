import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface QuoteRequest {
  mood: string;
  topic?: string;
  style?: 'inspirational' | 'sarcastic' | 'philosophical' | 'gen-z' | 'poetic';
  count?: number;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { mood, topic, style = 'inspirational', count = 3 }: QuoteRequest = await req.json();
    const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY");
    
    if (!OPENROUTER_API_KEY) {
      throw new Error("OPENROUTER_API_KEY is not configured");
    }

    const styleGuides = {
      'inspirational': 'uplifting, motivational, and empowering',
      'sarcastic': 'witty, ironic, with Gen Z humor and self-deprecating vibes',
      'philosophical': 'deep, thought-provoking, existential',
      'gen-z': 'relatable, meme-worthy, casual slang, self-aware humor',
      'poetic': 'lyrical, metaphorical, beautiful imagery'
    };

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
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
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

    return new Response(JSON.stringify({ quotes }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("generate-quote error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

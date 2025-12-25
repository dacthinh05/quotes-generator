import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface DesignRequest {
  quote: string;
  author?: string;
}

interface DesignSuggestion {
  template: 'paper' | 'retro' | 'geometry' | 'neon' | 'minimal' | 'y2k' | 'glassmorphism' | 'vaporwave';
  colorScheme: 'cyber' | 'bold' | 'pastel' | 'mono' | 'earth' | 'miami' | 'industrial' | 'sunset';
  fontSize: number;
  alignment: 'left' | 'center' | 'right';
  reasoning: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { quote, author }: DesignRequest = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are an expert graphic designer AI that analyzes quotes and suggests the perfect visual design. Consider:
- Quote length (short quotes can use larger fonts, long quotes need smaller)
- Emotional tone (energetic = bold colors, calm = pastel/earth, edgy = cyber/neon)
- Target audience (Gen Z = y2k/neon/vaporwave, professional = minimal/mono)

IMPORTANT: Respond ONLY with valid JSON, no markdown, no code blocks.`;

    const userPrompt = `Analyze this quote and suggest the perfect design:

Quote: "${quote}"
${author ? `Author: ${author}` : ''}
Character count: ${quote.length}

Respond with JSON in this exact format:
{
  "template": "paper|retro|geometry|neon|minimal|y2k|glassmorphism|vaporwave",
  "colorScheme": "cyber|bold|pastel|mono|earth|miami|industrial|sunset",
  "fontSize": number between 20-56 based on quote length,
  "alignment": "left|center|right",
  "reasoning": "brief explanation"
}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded" }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error("AI request failed");
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    let suggestion: DesignSuggestion;
    try {
      let cleanContent = content.trim();
      if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.replace(/```json?\n?/g, '').replace(/```$/g, '').trim();
      }
      suggestion = JSON.parse(cleanContent);
    } catch {
      // Fallback to sensible defaults based on quote length
      const length = quote.length;
      suggestion = {
        template: length > 150 ? 'minimal' : 'paper',
        colorScheme: 'mono',
        fontSize: length > 200 ? 24 : length > 100 ? 32 : 42,
        alignment: 'center',
        reasoning: 'Default suggestion based on quote length'
      };
    }

    return new Response(JSON.stringify({ suggestion }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (error) {
    console.error("auto-design error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

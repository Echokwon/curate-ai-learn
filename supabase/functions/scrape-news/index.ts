import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url } = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ success: false, error: 'URL is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const firecrawlKey = Deno.env.get('FIRECRAWL_API_KEY');
    if (!firecrawlKey) {
      return new Response(
        JSON.stringify({ success: false, error: 'Firecrawl not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Format URL
    let formattedUrl = url.trim();
    if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
      formattedUrl = `https://${formattedUrl}`;
    }

    console.log('Scraping URL:', formattedUrl);

    // Scrape the URL with Firecrawl
    const scrapeResponse = await fetch('https://api.firecrawl.dev/v1/scrape', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${firecrawlKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: formattedUrl,
        formats: ['markdown'],
        onlyMainContent: true,
      }),
    });

    const scrapeData = await scrapeResponse.json();

    if (!scrapeResponse.ok || !scrapeData.success) {
      console.error('Firecrawl error:', scrapeData);
      return new Response(
        JSON.stringify({ success: false, error: 'Failed to scrape URL' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const markdown = scrapeData.data?.markdown || '';
    const metadata = scrapeData.data?.metadata || {};

    console.log('Scraped content length:', markdown.length);

    // Use Lovable AI to generate news data
    const lovableKey = Deno.env.get('LOVABLE_API_KEY');
    if (!lovableKey) {
      return new Response(
        JSON.stringify({ success: false, error: 'AI not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const aiResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${lovableKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: `You are a news analyst for an AI education platform. Analyze the given news article and extract structured data in Korean.

Return a JSON object with these fields:
- title: Korean title for the news (max 60 chars, engaging)
- summary: 1-2 sentence summary in Korean
- content_points: array of 3 key bullet points in Korean
- topic: one of "generative_ai", "work_automation", "policy", "tools", "prompt", "video_ai", "education", "research"
- difficulty: one of "입문", "기초", "실전", "심화"
- read_time_minutes: estimated reading time (number)
- source_name: name of the original source
- kaec_comment_importance: why this news matters (Korean, 1-2 sentences)
- kaec_comment_impact: who is affected by this (Korean, 1-2 sentences)
- kaec_comment_action: one actionable step readers can take (Korean, 1 sentence)

Only return valid JSON, no markdown.`
          },
          {
            role: 'user',
            content: `Article URL: ${formattedUrl}\n\nOriginal Title: ${metadata.title || 'Unknown'}\n\nContent:\n${markdown.slice(0, 8000)}`
          }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "extract_news_data",
              description: "Extract structured news data from article",
              parameters: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  summary: { type: "string" },
                  content_points: { type: "array", items: { type: "string" } },
                  topic: { 
                    type: "string", 
                    enum: ["generative_ai", "work_automation", "policy", "tools", "prompt", "video_ai", "education", "research"] 
                  },
                  difficulty: { 
                    type: "string", 
                    enum: ["입문", "기초", "실전", "심화"] 
                  },
                  read_time_minutes: { type: "number" },
                  source_name: { type: "string" },
                  kaec_comment_importance: { type: "string" },
                  kaec_comment_impact: { type: "string" },
                  kaec_comment_action: { type: "string" }
                },
                required: ["title", "summary", "content_points", "topic", "difficulty", "read_time_minutes", "source_name", "kaec_comment_importance", "kaec_comment_impact", "kaec_comment_action"],
                additionalProperties: false
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "extract_news_data" } }
      }),
    });

    if (!aiResponse.ok) {
      const errText = await aiResponse.text();
      console.error('AI error:', aiResponse.status, errText);
      
      if (aiResponse.status === 429) {
        return new Response(
          JSON.stringify({ success: false, error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (aiResponse.status === 402) {
        return new Response(
          JSON.stringify({ success: false, error: 'AI credits exhausted. Please add credits.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ success: false, error: 'AI processing failed' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const aiData = await aiResponse.json();
    console.log('AI response:', JSON.stringify(aiData, null, 2));

    // Extract the function call result
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall || toolCall.function.name !== 'extract_news_data') {
      return new Response(
        JSON.stringify({ success: false, error: 'AI did not return expected data' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const newsData = JSON.parse(toolCall.function.arguments);

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          ...newsData,
          source_url: formattedUrl,
          thumbnail_url: metadata.ogImage || metadata.image || '',
          published_at: new Date().toISOString().split('T')[0],
          display_tab: 'today',
          source_type: 'ai_auto'
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

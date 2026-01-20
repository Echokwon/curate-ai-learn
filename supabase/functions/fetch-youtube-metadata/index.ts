import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function parseDuration(duration: string): { formatted: string; seconds: number } {
  // Parse ISO 8601 duration (PT1H2M3S)
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return { formatted: "0:00", seconds: 0 };
  
  const hours = parseInt(match[1] || "0");
  const minutes = parseInt(match[2] || "0");
  const seconds = parseInt(match[3] || "0");
  
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  
  let formatted: string;
  if (hours > 0) {
    formatted = `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  } else {
    formatted = `${minutes}:${String(seconds).padStart(2, "0")}`;
  }
  
  return { formatted, seconds: totalSeconds };
}

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  return match ? match[1] : null;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url } = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ success: false, error: "URL is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const videoId = extractYouTubeId(url);
    if (!videoId) {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid YouTube URL" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const YOUTUBE_API_KEY = Deno.env.get("YOUTUBE_API_KEY");
    
    if (!YOUTUBE_API_KEY) {
      console.log("YouTube API key not configured, returning basic info");
      // Return basic info without API
      return new Response(
        JSON.stringify({
          success: true,
          data: {
            videoId,
            title: "",
            channelName: "",
            duration: "0:00",
            durationSeconds: 0,
            thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            needsManualInput: true,
          }
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Fetching YouTube metadata for:", videoId);

    // Get video details from YouTube API
    const videosUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
    videosUrl.searchParams.set("part", "snippet,contentDetails");
    videosUrl.searchParams.set("id", videoId);
    videosUrl.searchParams.set("key", YOUTUBE_API_KEY);

    const response = await fetch(videosUrl.toString());
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("YouTube API error:", response.status, errorText);
      return new Response(
        JSON.stringify({ success: false, error: "Failed to fetch video info" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    
    if (!data.items || data.items.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: "Video not found" }),
        { status: 404, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const video = data.items[0];
    const { formatted, seconds } = parseDuration(video.contentDetails.duration);

    console.log("Successfully fetched metadata for:", video.snippet.title);

    return new Response(
      JSON.stringify({
        success: true,
        data: {
          videoId,
          title: video.snippet.title,
          channelName: video.snippet.channelTitle,
          duration: formatted,
          durationSeconds: seconds,
          thumbnailUrl: video.snippet.thumbnails.high?.url || 
                       video.snippet.thumbnails.default?.url ||
                       `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
          description: video.snippet.description?.slice(0, 500),
          needsManualInput: false,
        }
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Fetch metadata error:", error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

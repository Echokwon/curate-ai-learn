import { AspectRatio } from "@/components/ui/aspect-ratio";

interface VideoPlayerProps {
  youtubeUrl: string;
  title: string;
}

const getYoutubeEmbedUrl = (url: string): string => {
  // Extract video ID from various YouTube URL formats
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  const videoId = match && match[2].length === 11 ? match[2] : null;
  
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return url;
};

export const VideoPlayer = ({ youtubeUrl, title }: VideoPlayerProps) => {
  const embedUrl = getYoutubeEmbedUrl(youtubeUrl);

  return (
    <div className="rounded-xl overflow-hidden shadow-lg bg-card border border-border">
      <AspectRatio ratio={16 / 9}>
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        />
      </AspectRatio>
    </div>
  );
};

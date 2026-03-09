import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/hooks/useAuth";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { KaecCommentaryBox } from "@/components/video/KaecCommentaryBox";
import { RelatedVideos } from "@/components/video/RelatedVideos";
import { VideoDetailCTA } from "@/components/video/VideoDetailCTA";
import { SponsoredSection } from "@/components/sponsored/SponsoredSection";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { VideoSaveButtons } from "@/components/video/VideoSaveButtons";
import { useVideo, useRelatedVideos, getDifficultyColor } from "@/hooks/useVideos";
import { useDwellTimeTracking, usePageTracking } from "@/hooks/useAnalytics";
import { ArrowLeft, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const VideoDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data: video, isLoading: videoLoading } = useVideo(id || "");
  const { data: relatedVideos = [] } = useRelatedVideos(id || "", video?.relatedVideoIds || []);
  const { isAdmin } = useAuth();
  
  // Track page view and dwell time
  usePageTracking();
  useDwellTimeTracking('video', id);

  if (videoLoading) {
    return (
      <Layout>
        <div className="container-custom py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Skeleton className="aspect-video w-full rounded-lg" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-24 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!video) {
    return (
      <Layout>
        <div className="container-custom py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            영상을 찾을 수 없습니다
          </h1>
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로 돌아가기
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-background">
        {/* Back Navigation */}
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              <span>뒤로 가기</span>
            </Link>
            {isAdmin && (
              <Link to={`/video/${id}/edit`}>
                <Button variant="outline" size="sm">
                  <Pencil className="h-4 w-4 mr-2" />
                  편집
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="container-custom pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Video & Commentary */}
            <div className="lg:col-span-2 space-y-8">
              {/* Video Player */}
              <VideoPlayer 
                youtubeUrl={video.youtubeUrl} 
                title={video.title} 
              />

              {/* Video Info */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className={`${getDifficultyColor(video.difficulty)} text-white`}>
                    {video.difficulty}
                  </Badge>
                  {video.toolTags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-muted text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                  {video.title}
                </h1>
                
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="font-medium">{video.channelName}</span>
                    <span>•</span>
                    <span>{video.duration}</span>
                  </div>
                   <VideoSaveButtons videoId={video.id} />
                   <ShareButtons title={video.title} />
                </div>
                <p className="text-muted-foreground text-lg">
                  {video.summary}
                </p>
              </div>

              {/* KAEC Commentary */}
              <KaecCommentaryBox 
                kaecCommentary={video.kaecCommentary}
                relatedVideoIds={video.relatedVideoIds}
              />

              {/* CTA Section */}
              <VideoDetailCTA />
            </div>

            {/* Right Column - Related Videos & Sponsored */}
            <div className="lg:col-span-1 space-y-8">
              <RelatedVideos 
                videos={relatedVideos} 
                currentVideoId={video.id}
              />
              
              {/* Sponsored Content */}
              <SponsoredSection 
                title="이 단계의 사용자들이 함께 본 콘텐츠" 
                limit={2} 
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VideoDetail;

import React from "react";
import { Heart, Clock, Video } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { VideoCard } from "@/components/video/VideoCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useSavedVideos } from "@/hooks/useSavedVideos";

export const SavedVideosSection = () => {
  const sectionRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    if (window.location.hash === '#saved-videos' && sectionRef.current) {
      setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: 'smooth' }), 300);
    }
  }, []);
  const { data: favorites = [], isLoading: favLoading } = useSavedVideos("favorite");
  const { data: watchLater = [], isLoading: wlLoading } = useSavedVideos("watch_later");

  return (
    <Card ref={sectionRef} id="saved-videos">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Video className="h-5 w-5" />
          저장한 영상
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="favorite">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="favorite" className="flex items-center gap-1.5">
              <Heart className="h-4 w-4" />
              즐겨찾기 ({favorites.length})
            </TabsTrigger>
            <TabsTrigger value="watch_later" className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              나중에 보기 ({watchLater.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="favorite" className="mt-4">
            {favLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-64 w-full rounded-lg" />
                ))}
              </div>
            ) : favorites.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Heart className="h-8 w-8 mx-auto mb-2 opacity-30" />
                <p>즐겨찾기한 영상이 없습니다.</p>
                <p className="text-sm mt-1">영상의 ♥ 버튼을 눌러 추가해보세요.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {favorites.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="watch_later" className="mt-4">
            {wlLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-64 w-full rounded-lg" />
                ))}
              </div>
            ) : watchLater.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Clock className="h-8 w-8 mx-auto mb-2 opacity-30" />
                <p>나중에 보기 영상이 없습니다.</p>
                <p className="text-sm mt-1">영상의 🕐 버튼을 눌러 추가해보세요.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {watchLater.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

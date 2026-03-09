import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Heart, Clock, Video } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { VideoCard } from '@/components/video/VideoCard';
import { Skeleton } from '@/components/ui/skeleton';
import { useSavedVideos } from '@/hooks/useSavedVideos';
import { useAuth } from '@/hooks/useAuth';

const SavedVideos = () => {
  const navigate = useNavigate();
  const { loading, isAuthenticated } = useAuth();
  const { data: favorites = [], isLoading: favLoading } = useSavedVideos('favorite');
  const { data: watchLater = [], isLoading: wlLoading } = useSavedVideos('watch_later');

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-muted/30">
          <div className="gradient-navy py-8">
            <div className="container-kaec">
              <Skeleton className="h-10 w-48 bg-white/20" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <Layout>
      <div className="min-h-screen bg-muted/30">
        <div className="gradient-navy py-8">
          <div className="container-kaec">
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
              <Video className="h-7 w-7" />
              저장한 영상
            </h1>
            <p className="text-white/80">즐겨찾기하거나 나중에 볼 영상을 모아봅니다.</p>
          </div>
        </div>

        <div className="container-kaec py-8">
          <Tabs defaultValue="favorite">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="favorite" className="flex items-center gap-1.5">
                <Heart className="h-4 w-4" />
                즐겨찾기 ({favorites.length})
              </TabsTrigger>
              <TabsTrigger value="watch_later" className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                나중에 보기 ({watchLater.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="favorite" className="mt-6">
              {favLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-64 w-full rounded-lg" />
                  ))}
                </div>
              ) : favorites.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <Heart className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="text-lg font-medium">즐겨찾기한 영상이 없습니다.</p>
                  <p className="text-sm mt-1">영상의 ♥ 버튼을 눌러 추가해보세요.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favorites.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="watch_later" className="mt-6">
              {wlLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-64 w-full rounded-lg" />
                  ))}
                </div>
              ) : watchLater.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <Clock className="h-12 w-12 mx-auto mb-3 opacity-30" />
                  <p className="text-lg font-medium">나중에 보기 영상이 없습니다.</p>
                  <p className="text-sm mt-1">영상의 🕐 버튼을 눌러 추가해보세요.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {watchLater.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default SavedVideos;

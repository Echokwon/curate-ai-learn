import { Link } from "react-router-dom";
import { getVideoById } from "@/data/dummyVideos";
import { Lightbulb, Target, ArrowRight, Play } from "lucide-react";

interface KaecCommentaryProps {
  kaecCommentary: {
    whyWatch: string;
    whatYouLearn: string;
    nextSteps: string;
  };
  relatedVideoIds: string[];
}

export const KaecCommentaryBox = ({ kaecCommentary, relatedVideoIds }: KaecCommentaryProps) => {
  // Get first 3 related videos for "next steps"
  const nextVideos = relatedVideoIds
    .slice(0, 3)
    .map(id => getVideoById(id))
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">KAEC 해설</h2>
          <p className="text-sm text-muted-foreground">이 영상을 최대한 활용하는 방법</p>
        </div>
      </div>

      {/* Commentary Cards */}
      <div className="space-y-4">
        {/* Why Watch */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-primary font-bold text-sm">1</span>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-lg">
                왜 이 영상을 지금 봐야 하나요?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {kaecCommentary.whyWatch}
              </p>
            </div>
          </div>
        </div>

        {/* What You Learn */}
        <div className="bg-gradient-to-br from-accent/5 to-secondary/5 border border-accent/20 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
              <Target className="w-4 h-4 text-accent-foreground" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground text-lg">
                이걸 보면 무엇을 할 수 있나요?
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {kaecCommentary.whatYouLearn}
              </p>
            </div>
          </div>
        </div>

        {/* Next Steps with Video Recommendations */}
        <div className="bg-gradient-to-br from-secondary/5 to-muted/50 border border-secondary/30 rounded-xl p-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
              <ArrowRight className="w-4 h-4 text-secondary-foreground" />
            </div>
            <div className="space-y-2 flex-1">
              <h3 className="font-semibold text-foreground text-lg">
                다음으로 추천하는 영상
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {kaecCommentary.nextSteps}
              </p>
            </div>
          </div>

          {/* Recommended Videos List */}
          {nextVideos.length > 0 && (
            <div className="space-y-3 mt-4 pt-4 border-t border-border/50">
              {nextVideos.map((video, index) => (
                video && (
                  <Link
                    key={video.id}
                    to={`/video/${video.id}`}
                    className="flex items-center gap-3 p-3 rounded-lg bg-background/50 hover:bg-background transition-colors group"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Play className="w-3 h-3 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                        {video.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {video.difficulty} • {video.duration}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Crown, ArrowRight } from "lucide-react";

export const VideoDetailCTA = () => {
  return (
    <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 border border-primary/20 rounded-2xl p-6 md:p-8">
      <h3 className="text-lg font-bold text-foreground mb-2">
        더 많은 KAEC 콘텐츠를 받아보세요
      </h3>
      <p className="text-muted-foreground mb-6">
        AI 학습에 도움이 되는 큐레이션 콘텐츠를 무료로 구독하거나, 1:1 맞춤 교육을 받아보세요.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Newsletter CTA */}
        <Link to="/newsletter" className="block">
          <Button 
            variant="outline" 
            className="w-full h-auto py-4 px-4 flex flex-col items-center gap-2 hover:bg-primary/5 hover:border-primary/50 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground text-sm">뉴스레터 구독</p>
              <p className="text-xs text-muted-foreground">KAEC 추천 로드맵 받기</p>
            </div>
          </Button>
        </Link>

        {/* Consulting CTA */}
        <Link to="/consulting" className="block">
          <Button 
            variant="outline" 
            className="w-full h-auto py-4 px-4 flex flex-col items-center gap-2 hover:bg-accent/5 hover:border-accent/50 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <MessageSquare className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground text-sm">교육/컨설팅 문의</p>
              <p className="text-xs text-muted-foreground">1:1 맞춤 AI 교육</p>
            </div>
          </Button>
        </Link>

        {/* Premium CTA */}
        <Link to="/subscribe" className="block">
          <Button 
            className="w-full h-auto py-4 px-4 flex flex-col items-center gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all group"
          >
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-white text-sm">유료 구독</p>
              <p className="text-xs text-white/80">전체 해설 보기</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </div>
  );
};

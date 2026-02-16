import { Link } from "react-router-dom";
import { Clock, Calendar, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { type NewsItem, topicLabels } from "@/data/dummyNews";

interface NewsCardProps {
  news: NewsItem;
}

const difficultyColors: Record<string, string> = {
  '입문': 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
  '기초': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  '실전': 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  '심화': 'bg-red-500/10 text-red-600 border-red-500/20',
};

export function NewsCard({ news }: NewsCardProps) {
  const isCeoColumn = news.display_tab === 'ceo_column';

  return (
    <Link to={`/news/${news.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30">
        <div className="flex flex-col sm:flex-row">
          {/* Thumbnail - hide for CEO columns */}
          {!isCeoColumn && (
            <div className="relative w-full sm:w-40 md:w-48 h-40 sm:h-auto flex-shrink-0 overflow-hidden">
              <img
                src={news.thumbnail_url || '/placeholder.svg'}
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          <CardContent className="flex-1 p-4">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {topicLabels[news.topic]}
              </Badge>
              <Badge variant="outline" className={`text-xs ${difficultyColors[news.difficulty]}`}>
                {news.difficulty}
              </Badge>
            </div>

            {/* Title */}
            <h3 className="font-semibold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
              {news.title}
            </h3>

            {/* Summary */}
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {news.summary}
            </p>

            {/* KAEC Comment Preview */}
            <div className="flex items-start gap-2 p-2 rounded-md bg-primary/5 mb-3">
              <MessageSquare className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground line-clamp-1">
                <span className="font-medium text-foreground">KAEC:</span> {news.kaec_comment_importance}
              </p>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(news.published_at).toLocaleDateString('ko-KR')}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{news.read_time_minutes}분</span>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}

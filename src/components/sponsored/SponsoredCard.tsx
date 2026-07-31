import { ExternalLink, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { trackSponsorImpression } from "@/hooks/useAnalytics";
import { useEffect, useRef } from "react";

interface SponsoredCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  linkUrl: string;
  sponsorName: string;
  displayLabel?: string;
}

export const SponsoredCard = ({
  id,
  title,
  description,
  imageUrl,
  linkUrl,
  sponsorName,
  displayLabel = "추천 자료 (스폰서)",
}: SponsoredCardProps) => {
  const hasTrackedRef = useRef(false);

  // Track impression on mount
  useEffect(() => {
    if (!hasTrackedRef.current) {
      trackSponsorImpression(id, 'view');
      hasTrackedRef.current = true;
    }
  }, [id]);

  const handleClick = () => {
    trackSponsorImpression(id, 'click');
    window.open(linkUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card 
      className="group cursor-pointer border-dashed border-muted-foreground/30 bg-gradient-to-br from-muted/30 to-muted/10 hover:border-primary/30 hover:bg-muted/50 transition-all duration-300"
      onClick={handleClick}
    >
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Image */}
          {imageUrl && (
            <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-muted">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge 
                variant="outline" 
                className="text-[10px] px-1.5 py-0 bg-background/50 text-muted-foreground border-muted-foreground/30"
              >
                {displayLabel}
              </Badge>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="w-3 h-3 text-muted-foreground/50 hover:text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent side="top" className="max-w-[200px] text-xs">
                    <p>이 단계의 사용자들이 함께 본 콘텐츠입니다. 제공: {sponsorName}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            
            <h4 className="font-medium text-sm text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h4>
            
            <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
              {description}
            </p>
            
            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground/70">
              <ExternalLink className="w-3 h-3" />
              <span>{sponsorName}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

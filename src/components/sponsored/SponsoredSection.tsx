import { useSponsoredContent } from "@/hooks/useSponsoredContent";
import { SponsoredCard } from "./SponsoredCard";
import { Skeleton } from "@/components/ui/skeleton";

interface SponsoredSectionProps {
  title?: string;
  limit?: number;
  className?: string;
}

export const SponsoredSection = ({ 
  title = "이 단계의 사용자들이 함께 본 콘텐츠",
  limit = 2,
  className = ""
}: SponsoredSectionProps) => {
  const { data: sponsoredContent, isLoading } = useSponsoredContent(limit);

  if (isLoading) {
    return (
      <div className={`space-y-3 ${className}`}>
        <Skeleton className="h-4 w-48" />
        <div className="grid gap-3">
          {[...Array(limit)].map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      </div>
    );
  }

  if (!sponsoredContent || sponsoredContent.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-3 ${className}`}>
      <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="grid gap-3">
        {sponsoredContent.map((content) => (
          <SponsoredCard
            key={content.id}
            id={content.id}
            title={content.title}
            description={content.description}
            imageUrl={content.image_url}
            linkUrl={content.link_url}
            sponsorName={content.sponsor_name}
            displayLabel={content.display_label}
          />
        ))}
      </div>
    </div>
  );
};

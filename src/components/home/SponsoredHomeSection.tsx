import { useSponsoredContent } from "@/hooks/useSponsoredContent";
import { SponsoredCard } from "@/components/sponsored/SponsoredCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles } from "lucide-react";

export const SponsoredHomeSection = () => {
  const { data: sponsoredContent, isLoading } = useSponsoredContent(3);

  if (isLoading) {
    return (
      <section className="py-12 bg-muted/30">
        <div className="container-kaec">
          <Skeleton className="h-6 w-48 mb-6" />
          <div className="grid gap-4 md:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-28" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!sponsoredContent || sponsoredContent.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gradient-to-b from-muted/30 to-background">
      <div className="container-kaec">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">
            이 단계의 사용자들이 함께 본 콘텐츠
          </h2>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
    </section>
  );
};

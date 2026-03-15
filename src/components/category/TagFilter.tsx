import { cn } from "@/lib/utils";
import { PurposeTag, JobTag, ToolTag } from "@/data/dummyVideos";
import { useIsMobile } from "@/hooks/use-mobile";

interface TagFilterProps<T extends string> {
  title: string;
  tags: T[];
  selectedTags: T[];
  onToggle: (tag: T) => void;
  colorClass?: string;
}

export function TagFilter<T extends string>({
  title,
  tags,
  selectedTags,
  onToggle,
  colorClass = "bg-primary",
}: TagFilterProps<T>) {
  const isMobile = useIsMobile();

  return (
    <div className="space-y-3">
      {title && <h3 className="text-sm font-semibold text-foreground">{title}</h3>}
      <div
        className={cn(
          "flex gap-2",
          isMobile ? "flex-nowrap overflow-x-auto pb-2 scrollbar-hide" : "flex-wrap"
        )}
      >
        {tags.map((tag) => {
          const isSelected = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => onToggle(tag)}
              className={cn(
                "rounded-full font-medium transition-all duration-200 whitespace-nowrap",
                "border border-border hover:border-primary/50",
                isMobile ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
                isSelected
                  ? `${colorClass} text-primary-foreground border-transparent`
                  : "bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export const purposeTags: PurposeTag[] = ["업무", "돈벌기", "학습", "취미"];
export const jobTags: JobTag[] = ["직장인", "자영업", "교육자", "학생", "프리랜서", "부모/아이"];
export const toolTags: ToolTag[] = ["ChatGPT", "자동화", "영상AI", "이미지AI", "업무툴", "노션", "엑셀", "프롬프트"];

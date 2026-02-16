import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type NewsTopic, topicLabels } from "@/data/dummyNews";

interface NewsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  topic: NewsTopic | 'all';
  onTopicChange: (value: NewsTopic | 'all') => void;
}

export function NewsFilters({
  search,
  onSearchChange,
  topic,
  onTopicChange,
}: NewsFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="뉴스 검색..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Topic Filter */}
      <Select value={topic} onValueChange={(v) => onTopicChange(v as NewsTopic | 'all')}>
        <SelectTrigger className="w-full sm:w-36">
          <SelectValue placeholder="주제" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체 주제</SelectItem>
          {Object.entries(topicLabels).map(([key, label]) => (
            <SelectItem key={key} value={key}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
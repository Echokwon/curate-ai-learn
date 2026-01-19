import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type NewsTopic, type DifficultyLevel, topicLabels } from "@/data/dummyNews";

interface NewsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  topic: NewsTopic | 'all';
  onTopicChange: (value: NewsTopic | 'all') => void;
  difficulty: DifficultyLevel | 'all';
  onDifficultyChange: (value: DifficultyLevel | 'all') => void;
}

export function NewsFilters({
  search,
  onSearchChange,
  topic,
  onTopicChange,
  difficulty,
  onDifficultyChange,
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

      {/* Difficulty Filter */}
      <Select value={difficulty} onValueChange={(v) => onDifficultyChange(v as DifficultyLevel | 'all')}>
        <SelectTrigger className="w-full sm:w-28">
          <SelectValue placeholder="난이도" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">전체</SelectItem>
          <SelectItem value="입문">입문</SelectItem>
          <SelectItem value="기초">기초</SelectItem>
          <SelectItem value="실전">실전</SelectItem>
          <SelectItem value="심화">심화</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

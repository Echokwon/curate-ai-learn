import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2, Loader2, Eye, MousePointer, ExternalLink } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface SponsoredContent {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  link_url: string;
  sponsor_name: string;
  is_active: boolean;
  target_difficulty: string[] | null;
  target_categories: string[] | null;
  display_label: string | null;
  impression_count: number | null;
  click_count: number | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
}

const difficulties = ['입문', '기초', '실전', '심화'];
const categories = [
  { value: 'generative_ai', label: '생성형 AI' },
  { value: 'work_automation', label: '업무 자동화' },
  { value: 'tools', label: 'AI 도구' },
  { value: 'prompt', label: '프롬프트' },
  { value: 'video_ai', label: '영상 AI' },
  { value: 'education', label: '교육' },
];

const defaultFormData = {
  title: '',
  description: '',
  image_url: '',
  link_url: '',
  sponsor_name: '',
  display_label: '추천 자료 (스폰서)',
  target_difficulty: [] as string[],
  target_categories: [] as string[],
  is_active: true,
  start_date: '',
  end_date: '',
};

export const SponsorManager = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<SponsoredContent | null>(null);
  const [formData, setFormData] = useState(defaultFormData);

  const { data: sponsors = [], isLoading } = useQuery({
    queryKey: ['sponsored_content_admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('sponsored_content')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as SponsoredContent[];
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (data: typeof formData & { id?: string }) => {
      const payload = {
        title: data.title,
        description: data.description,
        image_url: data.image_url || null,
        link_url: data.link_url,
        sponsor_name: data.sponsor_name,
        display_label: data.display_label || '추천 자료 (스폰서)',
        target_difficulty: data.target_difficulty.length > 0 ? data.target_difficulty : null,
        target_categories: data.target_categories.length > 0 ? data.target_categories : null,
        is_active: data.is_active,
        start_date: data.start_date || null,
        end_date: data.end_date || null,
      };

      if (data.id) {
        const { error } = await supabase
          .from('sponsored_content')
          .update(payload)
          .eq('id', data.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('sponsored_content')
          .insert(payload);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sponsored_content_admin'] });
      queryClient.invalidateQueries({ queryKey: ['sponsored_content'] });
      toast({
        title: editingItem ? '수정 완료' : '추가 완료',
        description: `스폰서 콘텐츠가 ${editingItem ? '수정' : '추가'}되었습니다.`,
      });
      handleCloseDialog();
    },
    onError: (error) => {
      console.error('Save error:', error);
      toast({
        title: '저장 실패',
        description: '스폰서 콘텐츠 저장 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('sponsored_content')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sponsored_content_admin'] });
      queryClient.invalidateQueries({ queryKey: ['sponsored_content'] });
      toast({
        title: '삭제 완료',
        description: '스폰서 콘텐츠가 삭제되었습니다.',
      });
    },
    onError: (error) => {
      console.error('Delete error:', error);
      toast({
        title: '삭제 실패',
        description: '스폰서 콘텐츠 삭제 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    },
  });

  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { error } = await supabase
        .from('sponsored_content')
        .update({ is_active })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sponsored_content_admin'] });
      queryClient.invalidateQueries({ queryKey: ['sponsored_content'] });
    },
  });

  const handleOpenDialog = (item?: SponsoredContent) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        description: item.description,
        image_url: item.image_url || '',
        link_url: item.link_url,
        sponsor_name: item.sponsor_name,
        display_label: item.display_label || '추천 자료 (스폰서)',
        target_difficulty: item.target_difficulty || [],
        target_categories: item.target_categories || [],
        is_active: item.is_active,
        start_date: item.start_date || '',
        end_date: item.end_date || '',
      });
    } else {
      setEditingItem(null);
      setFormData(defaultFormData);
    }
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingItem(null);
    setFormData(defaultFormData);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.description || !formData.link_url || !formData.sponsor_name) {
      toast({
        title: '필수 정보 누락',
        description: '제목, 설명, 링크 URL, 스폰서명은 필수입니다.',
        variant: 'destructive',
      });
      return;
    }

    saveMutation.mutate({
      ...formData,
      id: editingItem?.id,
    });
  };

  const handleDifficultyToggle = (diff: string) => {
    setFormData(prev => ({
      ...prev,
      target_difficulty: prev.target_difficulty.includes(diff)
        ? prev.target_difficulty.filter(d => d !== diff)
        : [...prev.target_difficulty, diff],
    }));
  };

  const handleCategoryToggle = (cat: string) => {
    setFormData(prev => ({
      ...prev,
      target_categories: prev.target_categories.includes(cat)
        ? prev.target_categories.filter(c => c !== cat)
        : [...prev.target_categories, cat],
    }));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>스폰서 콘텐츠 관리</CardTitle>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => handleOpenDialog()}>
                <Plus className="h-4 w-4 mr-2" />
                새 스폰서 추가
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingItem ? '스폰서 콘텐츠 수정' : '새 스폰서 콘텐츠 추가'}
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">제목 *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="스폰서 콘텐츠 제목"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sponsor_name">스폰서명 *</Label>
                    <Input
                      id="sponsor_name"
                      value={formData.sponsor_name}
                      onChange={(e) => setFormData(prev => ({ ...prev, sponsor_name: e.target.value }))}
                      placeholder="스폰서 회사/브랜드명"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">설명 *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="콘텐츠 설명"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="link_url">링크 URL *</Label>
                    <Input
                      id="link_url"
                      value={formData.link_url}
                      onChange={(e) => setFormData(prev => ({ ...prev, link_url: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="image_url">이미지 URL</Label>
                    <Input
                      id="image_url"
                      value={formData.image_url}
                      onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="display_label">표시 라벨</Label>
                  <Input
                    id="display_label"
                    value={formData.display_label}
                    onChange={(e) => setFormData(prev => ({ ...prev, display_label: e.target.value }))}
                    placeholder="추천 자료 (스폰서)"
                  />
                </div>

                <div>
                  <Label>타겟 난이도</Label>
                  <p className="text-sm text-muted-foreground mb-2">
                    선택하지 않으면 모든 난이도에 표시됩니다.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {difficulties.map((diff) => (
                      <Badge
                        key={diff}
                        variant={formData.target_difficulty.includes(diff) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => handleDifficultyToggle(diff)}
                      >
                        {diff}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>타겟 카테고리</Label>
                  <p className="text-sm text-muted-foreground mb-2">
                    선택하지 않으면 모든 카테고리에 표시됩니다.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <Badge
                        key={cat.value}
                        variant={formData.target_categories.includes(cat.value) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => handleCategoryToggle(cat.value)}
                      >
                        {cat.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start_date">시작일</Label>
                    <Input
                      id="start_date"
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="end_date">종료일</Label>
                    <Input
                      id="end_date"
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={formData.is_active}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                  />
                  <Label>활성화</Label>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">취소</Button>
                </DialogClose>
                <Button onClick={handleSubmit} disabled={saveMutation.isPending}>
                  {saveMutation.isPending ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : null}
                  {editingItem ? '수정' : '추가'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : sponsors.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            등록된 스폰서 콘텐츠가 없습니다.
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>제목</TableHead>
                  <TableHead>스폰서</TableHead>
                  <TableHead className="text-center">노출</TableHead>
                  <TableHead className="text-center">클릭</TableHead>
                  <TableHead className="text-center">활성</TableHead>
                  <TableHead className="text-right">액션</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sponsors.map((sponsor) => (
                  <TableRow key={sponsor.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium truncate max-w-[200px]">{sponsor.title}</p>
                        <div className="flex gap-1 mt-1">
                          {sponsor.target_difficulty?.slice(0, 2).map((d) => (
                            <Badge key={d} variant="secondary" className="text-xs">
                              {d}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {sponsor.sponsor_name}
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        <Eye className="h-3 w-3" />
                        {sponsor.impression_count || 0}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                        <MousePointer className="h-3 w-3" />
                        {sponsor.click_count || 0}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={sponsor.is_active}
                        onCheckedChange={(checked) => 
                          toggleActiveMutation.mutate({ id: sponsor.id, is_active: checked })
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <a
                          href={sponsor.link_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleOpenDialog(sponsor)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>스폰서 콘텐츠 삭제</AlertDialogTitle>
                              <AlertDialogDescription>
                                정말 이 스폰서 콘텐츠를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>취소</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteMutation.mutate(sponsor.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                삭제
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

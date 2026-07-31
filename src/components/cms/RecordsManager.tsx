import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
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
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Pencil,
  Trash2,
  GraduationCap,
  Briefcase,
  Image as ImageIcon,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import {
  useEducationRecords,
  useConsultingRecords,
  useCreateEducationRecord,
  useUpdateEducationRecord,
  useDeleteEducationRecord,
  useCreateConsultingRecord,
  useUpdateConsultingRecord,
  useDeleteConsultingRecord,
  EducationRecord,
  ConsultingRecord,
} from "@/hooks/useRecords";
import { useToast } from "@/hooks/use-toast";
import { ImageUpload } from "./ImageUpload";

export function RecordsManager() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<"education" | "consulting">("education");

  // Education Records
  const { data: educationRecords = [], isLoading: eduLoading } = useEducationRecords();
  const createEducation = useCreateEducationRecord();
  const updateEducation = useUpdateEducationRecord();
  const deleteEducation = useDeleteEducationRecord();

  // Consulting Records
  const { data: consultingRecords = [], isLoading: conLoading } = useConsultingRecords();
  const createConsulting = useCreateConsultingRecord();
  const updateConsulting = useUpdateConsultingRecord();
  const deleteConsulting = useDeleteConsultingRecord();

  // Education Dialog State
  const [isEduDialogOpen, setIsEduDialogOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<EducationRecord | null>(null);
  const [eduForm, setEduForm] = useState({
    topic: "",
    title: "",
    date: new Date().toISOString().split("T")[0],
    thumbnail_url: "",
    tags: "",
    description: "",
    display_order: 0,
    is_visible: true,
  });

  // Consulting Dialog State
  const [isConDialogOpen, setIsConDialogOpen] = useState(false);
  const [editingCon, setEditingCon] = useState<ConsultingRecord | null>(null);
  const [conForm, setConForm] = useState({
    date: new Date().toISOString().split("T")[0],
    content: "",
    thumbnail_url: "",
    tags: "",
    description: "",
    display_order: 0,
    is_visible: true,
  });

  // Education Handlers
  const resetEduForm = () => {
    setEduForm({
      topic: "",
      title: "",
      date: new Date().toISOString().split("T")[0],
      thumbnail_url: "",
      tags: "",
      description: "",
      display_order: 0,
      is_visible: true,
    });
    setEditingEdu(null);
  };

  const openEditEdu = (record: EducationRecord) => {
    setEditingEdu(record);
    setEduForm({
      topic: record.topic,
      title: record.title,
      date: record.date,
      thumbnail_url: record.thumbnail_url || "",
      tags: record.tags.join(", "),
      description: record.description || "",
      display_order: record.display_order,
      is_visible: record.is_visible,
    });
    setIsEduDialogOpen(true);
  };

  const handleSaveEdu = async () => {
    if (!eduForm.topic || !eduForm.title) {
      toast({
        title: "필수 정보 누락",
        description: "교육 주제와 강의 주제는 필수입니다.",
        variant: "destructive",
      });
      return;
    }

    const data = {
      topic: eduForm.topic,
      title: eduForm.title,
      date: eduForm.date,
      thumbnail_url: eduForm.thumbnail_url || null,
      tags: eduForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
      description: eduForm.description || null,
      display_order: eduForm.display_order,
      is_visible: eduForm.is_visible,
    };

    try {
      if (editingEdu) {
        await updateEducation.mutateAsync({ id: editingEdu.id, ...data });
        toast({ title: "수정 완료", description: "교육 실적이 수정되었습니다." });
      } else {
        await createEducation.mutateAsync(data);
        toast({ title: "추가 완료", description: "교육 실적이 추가되었습니다." });
      }
      setIsEduDialogOpen(false);
      resetEduForm();
    } catch (error) {
      toast({
        title: "오류 발생",
        description: "저장 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteEdu = async (id: string) => {
    try {
      await deleteEducation.mutateAsync(id);
      toast({ title: "삭제 완료", description: "교육 실적이 삭제되었습니다." });
    } catch (error) {
      toast({
        title: "삭제 실패",
        description: "삭제 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  // Consulting Handlers
  const resetConForm = () => {
    setConForm({
      date: new Date().toISOString().split("T")[0],
      content: "",
      thumbnail_url: "",
      tags: "",
      description: "",
      display_order: 0,
      is_visible: true,
    });
    setEditingCon(null);
  };

  const openEditCon = (record: ConsultingRecord) => {
    setEditingCon(record);
    setConForm({
      date: record.date,
      content: record.content,
      thumbnail_url: record.thumbnail_url || "",
      tags: record.tags?.join(", ") || "",
      description: record.description || "",
      display_order: record.display_order,
      is_visible: record.is_visible,
    });
    setIsConDialogOpen(true);
  };

  const handleSaveCon = async () => {
    if (!conForm.content) {
      toast({
        title: "필수 정보 누락",
        description: "컨설팅 내용은 필수입니다.",
        variant: "destructive",
      });
      return;
    }

    const data = {
      date: conForm.date,
      content: conForm.content,
      thumbnail_url: conForm.thumbnail_url || null,
      tags: conForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
      description: conForm.description || null,
      display_order: conForm.display_order,
      is_visible: conForm.is_visible,
    };

    try {
      if (editingCon) {
        await updateConsulting.mutateAsync({ id: editingCon.id, ...data });
        toast({ title: "수정 완료", description: "컨설팅 실적이 수정되었습니다." });
      } else {
        await createConsulting.mutateAsync(data);
        toast({ title: "추가 완료", description: "컨설팅 실적이 추가되었습니다." });
      }
      setIsConDialogOpen(false);
      resetConForm();
    } catch (error) {
      toast({
        title: "오류 발생",
        description: "저장 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCon = async (id: string) => {
    try {
      await deleteConsulting.mutateAsync(id);
      toast({ title: "삭제 완료", description: "컨설팅 실적이 삭제되었습니다." });
    } catch (error) {
      toast({
        title: "삭제 실패",
        description: "삭제 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  const toggleVisibility = async (type: "education" | "consulting", id: string, currentValue: boolean) => {
    try {
      if (type === "education") {
        await updateEducation.mutateAsync({ id, is_visible: !currentValue });
      } else {
        await updateConsulting.mutateAsync({ id, is_visible: !currentValue });
      }
      toast({
        title: currentValue ? "비공개로 변경" : "공개로 변경",
        description: "노출 상태가 변경되었습니다.",
      });
    } catch (error) {
      toast({
        title: "오류",
        description: "변경 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              교육 실적
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent" />
              <span className="text-2xl font-bold">{educationRecords.length}</span>
              <span className="text-muted-foreground">건</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              컨설팅 실적
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{consultingRecords.length}</span>
              <span className="text-muted-foreground">건</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "education" | "consulting")}>
            <div className="flex items-center justify-between">
              <TabsList>
                <TabsTrigger value="education" className="gap-2">
                  <GraduationCap className="h-4 w-4" />
                  교육 실적
                </TabsTrigger>
                <TabsTrigger value="consulting" className="gap-2">
                  <Briefcase className="h-4 w-4" />
                  컨설팅 실적
                </TabsTrigger>
              </TabsList>

              {activeTab === "education" ? (
                <Dialog open={isEduDialogOpen} onOpenChange={(open) => {
                  setIsEduDialogOpen(open);
                  if (!open) resetEduForm();
                }}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      교육 실적 추가
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>
                        {editingEdu ? "교육 실적 수정" : "새 교육 실적 추가"}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>교육 주제 *</Label>
                          <Input
                            value={eduForm.topic}
                            onChange={(e) => setEduForm((p) => ({ ...p, topic: e.target.value }))}
                            placeholder="기업 AI 역량 강화"
                          />
                        </div>
                        <div>
                          <Label>강의 일자 *</Label>
                          <Input
                            type="date"
                            value={eduForm.date}
                            onChange={(e) => setEduForm((p) => ({ ...p, date: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>강의 주제 *</Label>
                        <Input
                          value={eduForm.title}
                          onChange={(e) => setEduForm((p) => ({ ...p, title: e.target.value }))}
                          placeholder="삼성전자 임직원 AI 활용 교육"
                        />
                      </div>
                      <ImageUpload
                        value={eduForm.thumbnail_url || null}
                        onChange={(url) => setEduForm((p) => ({ ...p, thumbnail_url: url || "" }))}
                        folder="education"
                        label="썸네일 이미지"
                      />
                      <div>
                        <Label>태그 (쉼표로 구분)</Label>
                        <Input
                          value={eduForm.tags}
                          onChange={(e) => setEduForm((p) => ({ ...p, tags: e.target.value }))}
                          placeholder="기업, ChatGPT, 업무자동화"
                        />
                      </div>
                      <div>
                        <Label>설명</Label>
                        <Textarea
                          value={eduForm.description}
                          onChange={(e) => setEduForm((p) => ({ ...p, description: e.target.value }))}
                          placeholder="교육 내용에 대한 상세 설명..."
                          rows={3}
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <Label>정렬 순서</Label>
                          <Input
                            type="number"
                            value={eduForm.display_order}
                            onChange={(e) => setEduForm((p) => ({ ...p, display_order: parseInt(e.target.value) || 0 }))}
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-6">
                          <Switch
                            checked={eduForm.is_visible}
                            onCheckedChange={(checked) => setEduForm((p) => ({ ...p, is_visible: checked }))}
                          />
                          <Label>공개</Label>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">취소</Button>
                      </DialogClose>
                      <Button
                        onClick={handleSaveEdu}
                        disabled={createEducation.isPending || updateEducation.isPending}
                      >
                        {(createEducation.isPending || updateEducation.isPending) && (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        )}
                        {editingEdu ? "수정" : "추가"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : (
                <Dialog open={isConDialogOpen} onOpenChange={(open) => {
                  setIsConDialogOpen(open);
                  if (!open) resetConForm();
                }}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      컨설팅 실적 추가
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>
                        {editingCon ? "컨설팅 실적 수정" : "새 컨설팅 실적 추가"}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div>
                        <Label>컨설팅 일자 *</Label>
                        <Input
                          type="date"
                          value={conForm.date}
                          onChange={(e) => setConForm((p) => ({ ...p, date: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label>컨설팅 내용 *</Label>
                        <Textarea
                          value={conForm.content}
                          onChange={(e) => setConForm((p) => ({ ...p, content: e.target.value }))}
                          placeholder="중소기업 AI 도입 전략 컨설팅 - 업무 프로세스 분석 및 자동화 방안 수립"
                          rows={3}
                        />
                      </div>
                      <ImageUpload
                        value={conForm.thumbnail_url || null}
                        onChange={(url) => setConForm((p) => ({ ...p, thumbnail_url: url || "" }))}
                        folder="consulting"
                        label="썸네일 이미지"
                      />
                      <div>
                        <Label>태그 (쉼표로 구분)</Label>
                        <Input
                          value={conForm.tags}
                          onChange={(e) => setConForm((p) => ({ ...p, tags: e.target.value }))}
                          placeholder="기업, AI전환, 업무자동화"
                        />
                      </div>
                      <div>
                        <Label>상세 설명</Label>
                        <Textarea
                          value={conForm.description}
                          onChange={(e) => setConForm((p) => ({ ...p, description: e.target.value }))}
                          placeholder="컨설팅에 대한 상세 설명..."
                          rows={3}
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <Label>정렬 순서</Label>
                          <Input
                            type="number"
                            value={conForm.display_order}
                            onChange={(e) => setConForm((p) => ({ ...p, display_order: parseInt(e.target.value) || 0 }))}
                          />
                        </div>
                        <div className="flex items-center gap-2 pt-6">
                          <Switch
                            checked={conForm.is_visible}
                            onCheckedChange={(checked) => setConForm((p) => ({ ...p, is_visible: checked }))}
                          />
                          <Label>공개</Label>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">취소</Button>
                      </DialogClose>
                      <Button
                        onClick={handleSaveCon}
                        disabled={createConsulting.isPending || updateConsulting.isPending}
                      >
                        {(createConsulting.isPending || updateConsulting.isPending) && (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        )}
                        {editingCon ? "수정" : "추가"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {/* Education Tab Content */}
            <TabsContent value="education" className="mt-6">
              {eduLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : educationRecords.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  등록된 교육 실적이 없습니다.
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">이미지</TableHead>
                        <TableHead>교육 주제</TableHead>
                        <TableHead>강의 주제</TableHead>
                        <TableHead className="w-28">일자</TableHead>
                        <TableHead className="w-24">공개</TableHead>
                        <TableHead className="w-28">관리</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {educationRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>
                            {record.thumbnail_url ? (
                              <img
                                src={record.thumbnail_url}
                                alt=""
                                className="w-12 h-8 rounded object-cover"
                              />
                            ) : (
                              <div className="w-12 h-8 rounded bg-muted flex items-center justify-center">
                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{record.topic}</Badge>
                          </TableCell>
                          <TableCell className="font-medium max-w-xs truncate">
                            {record.title}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {record.date}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleVisibility("education", record.id, record.is_visible)}
                            >
                              {record.is_visible ? (
                                <Eye className="h-4 w-4 text-accent" />
                              ) : (
                                <EyeOff className="h-4 w-4 text-muted-foreground" />
                              )}
                            </Button>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openEditEdu(record)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>삭제 확인</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      이 교육 실적을 삭제하시겠습니까?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>취소</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteEdu(record.id)}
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
            </TabsContent>

            {/* Consulting Tab Content */}
            <TabsContent value="consulting" className="mt-6">
              {conLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : consultingRecords.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  등록된 컨설팅 실적이 없습니다.
                </div>
              ) : (
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-16">이미지</TableHead>
                        <TableHead>컨설팅 내용</TableHead>
                        <TableHead className="w-28">일자</TableHead>
                        <TableHead className="w-24">공개</TableHead>
                        <TableHead className="w-28">관리</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {consultingRecords.map((record) => (
                        <TableRow key={record.id}>
                          <TableCell>
                            {record.thumbnail_url ? (
                              <img
                                src={record.thumbnail_url}
                                alt=""
                                className="w-12 h-8 rounded object-cover"
                              />
                            ) : (
                              <div className="w-12 h-8 rounded bg-muted flex items-center justify-center">
                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="font-medium max-w-md truncate">
                            {record.content}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {record.date}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleVisibility("consulting", record.id, record.is_visible)}
                            >
                              {record.is_visible ? (
                                <Eye className="h-4 w-4 text-accent" />
                              ) : (
                                <EyeOff className="h-4 w-4 text-muted-foreground" />
                              )}
                            </Button>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => openEditCon(record)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>삭제 확인</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      이 컨설팅 실적을 삭제하시겠습니까?
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>취소</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteCon(record.id)}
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
            </TabsContent>
          </Tabs>
        </CardHeader>
      </Card>
    </div>
  );
}

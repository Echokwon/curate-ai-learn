import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { User, Mail, Calendar, Settings, Loader2, Check } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { UserManagement } from '@/components/admin/UserManagement';
import { SavedVideosSection } from '@/components/mypage/SavedVideosSection';

const difficulties = ['입문', '기초', '실전', '심화'] as const;
const categories = [
  { value: 'generative_ai', label: '생성형 AI' },
  { value: 'work_automation', label: '업무 자동화' },
  { value: 'tools', label: 'AI 도구' },
  { value: 'prompt', label: '프롬프트' },
  { value: 'video_ai', label: '영상 AI' },
  { value: 'education', label: '교육' },
];

const MyPage = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, isAuthenticated, isAdmin } = useAuth();
  const { profile, loading: profileLoading, updateProfile } = useProfile();
  
  const [displayName, setDisplayName] = useState('');
  const [preferredDifficulty, setPreferredDifficulty] = useState('입문');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/auth');
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name || '');
      setPreferredDifficulty(profile.preferred_difficulty || '입문');
      setSelectedCategories(profile.interest_categories || []);
    }
  }, [profile]);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    await updateProfile({
      display_name: displayName,
      preferred_difficulty: preferredDifficulty,
      interest_categories: selectedCategories,
    });
    setIsSaving(false);
  };

  if (authLoading || profileLoading) {
    return (
      <Layout>
        <div className="min-h-screen bg-muted/30">
          <div className="gradient-navy py-8">
            <div className="container-kaec">
              <Skeleton className="h-10 w-48 bg-white/20" />
            </div>
          </div>
          <div className="container-kaec py-8">
            <div className="max-w-2xl mx-auto space-y-6">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const initials = displayName
    ? displayName.slice(0, 2).toUpperCase()
    : user?.email?.slice(0, 2).toUpperCase() || 'U';

  return (
    <Layout>
      <div className="min-h-screen bg-muted/30">
        {/* Header */}
        <div className="gradient-navy py-8">
          <div className="container-kaec">
            <h1 className="text-3xl font-bold text-white mb-2">마이페이지</h1>
            <p className="text-white/80">프로필과 학습 설정을 관리하세요.</p>
          </div>
        </div>

        <div className="container-kaec py-8">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Profile Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  프로필 정보
                </CardTitle>
                <CardDescription>
                  기본 정보를 확인하고 수정할 수 있습니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar & Name */}
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="text-lg bg-primary text-primary-foreground">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Label htmlFor="displayName">표시 이름</Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="이름을 입력하세요"
                      className="mt-1"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    이메일
                  </Label>
                  <Input
                    value={user?.email || ''}
                    disabled
                    className="mt-1 bg-muted"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    이메일은 변경할 수 없습니다.
                  </p>
                </div>

                {/* Join Date */}
                <div>
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    가입일
                  </Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    {profile?.created_at
                      ? new Date(profile.created_at).toLocaleDateString('ko-KR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })
                      : '-'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Learning Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  학습 설정
                </CardTitle>
                <CardDescription>
                  맞춤형 콘텐츠 추천을 위한 설정입니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Preferred Difficulty */}
                <div>
                  <Label>선호 난이도</Label>
                  <Select
                    value={preferredDifficulty}
                    onValueChange={setPreferredDifficulty}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Interest Categories */}
                <div>
                  <Label>관심 카테고리</Label>
                  <p className="text-sm text-muted-foreground mb-3">
                    관심 있는 분야를 선택하세요. 맞춤 콘텐츠 추천에 활용됩니다.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <Badge
                        key={category.value}
                        variant={selectedCategories.includes(category.value) ? 'default' : 'outline'}
                        className="cursor-pointer transition-colors"
                        onClick={() => handleCategoryToggle(category.value)}
                      >
                        {selectedCategories.includes(category.value) && (
                          <Check className="h-3 w-3 mr-1" />
                        )}
                        {category.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Save Button */}
                <Button onClick={handleSave} disabled={isSaving} className="w-full">
                  {isSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      저장 중...
                    </>
                  ) : (
                    '변경사항 저장'
                  )}
                </Button>
              </CardContent>
            </Card>
            {/* Saved Videos */}
            <SavedVideosSection />
            {/* Admin: User Management */}
            {isAdmin && <UserManagement />}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MyPage;

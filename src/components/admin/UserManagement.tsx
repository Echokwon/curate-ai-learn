import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Shield, ShieldCheck, Loader2, Search, Users, CalendarDays, Mail } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserWithRole {
  user_id: string;
  display_name: string | null;
  email: string;
  is_admin: boolean;
  created_at: string;
}

export const UserManagement = () => {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data: profiles, error: profileError } = await supabase
        .from('profiles')
        .select('user_id, display_name, created_at')
        .order('created_at', { ascending: true });

      if (profileError) throw profileError;

      const { data: roles, error: roleError } = await supabase
        .from('user_roles')
        .select('user_id, role')
        .eq('role', 'admin');

      if (roleError) throw roleError;

      const adminUserIds = new Set(roles?.map(r => r.user_id) || []);

      // Fetch emails via edge function
      let emailMap: Record<string, string> = {};
      try {
        const { data, error } = await supabase.functions.invoke('get-user-emails');
        if (!error && data?.emailMap) {
          emailMap = data.emailMap;
        }
      } catch {
        // Silently fail - emails just won't show
      }

      const usersWithRoles: UserWithRole[] = (profiles || []).map(p => ({
        user_id: p.user_id,
        display_name: p.display_name,
        email: emailMap[p.user_id] || '',
        is_admin: adminUserIds.has(p.user_id),
        created_at: p.created_at,
      }));

      setUsers(usersWithRoles);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      toast.error('유저 목록을 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    const q = searchQuery.toLowerCase();
    return users.filter(u =>
      u.display_name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const adminCount = users.filter(u => u.is_admin).length;

  const toggleAdmin = async (userId: string, currentlyAdmin: boolean) => {
    setTogglingId(userId);
    try {
      if (currentlyAdmin) {
        const { error } = await supabase
          .from('user_roles')
          .delete()
          .eq('user_id', userId)
          .eq('role', 'admin');
        if (error) throw error;
        toast.success('관리자 권한이 해제되었습니다.');
      } else {
        const { error } = await supabase
          .from('user_roles')
          .insert({ user_id: userId, role: 'admin' });
        if (error) throw error;
        toast.success('관리자 권한이 부여되었습니다.');
      }
      await fetchUsers();
    } catch (err) {
      console.error('Failed to toggle role:', err);
      toast.error('권한 변경에 실패했습니다.');
    } finally {
      setTogglingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-60 mt-1" />
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          유저 관리
        </CardTitle>
        <CardDescription>
          가입된 유저의 등급을 관리합니다. 관리자는 CMS 및 글쓰기 기능을 사용할 수 있습니다.
        </CardDescription>
        <div className="flex items-center gap-4 pt-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            전체 <span className="font-semibold text-foreground">{users.length}</span>명
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4" />
            관리자 <span className="font-semibold text-foreground">{adminCount}</span>명
          </div>
        </div>
        <div className="relative pt-2">
          <Search className="absolute left-3 top-1/2 translate-y-[1px] h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="이름 또는 이메일로 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 max-w-sm"
          />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {filteredUsers.map(user => {
            const initials = user.display_name
              ? user.display_name.slice(0, 2).toUpperCase()
              : 'U';
            const isCurrentUser = togglingId === user.user_id;

            return (
              <div
                key={user.user_id}
                className="flex items-center justify-between p-3 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-muted text-muted-foreground text-sm">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">
                      {user.display_name || '이름 없음'}
                    </p>
                    {user.email && (
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        {user.email}
                      </p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant={user.is_admin ? 'default' : 'secondary'}
                      >
                        {user.is_admin ? (
                          <>
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            관리자
                          </>
                        ) : (
                          '일반'
                        )}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <CalendarDays className="h-3 w-3" />
                        {formatDate(user.created_at)}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={user.is_admin ? 'destructive' : 'outline'}
                  onClick={() => toggleAdmin(user.user_id, user.is_admin)}
                  disabled={isCurrentUser}
                >
                  {isCurrentUser ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : user.is_admin ? (
                    '권한 해제'
                  ) : (
                    '관리자 지정'
                  )}
                </Button>
              </div>
            );
          })}
          {filteredUsers.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              {searchQuery ? '검색 결과가 없습니다.' : '가입된 유저가 없습니다.'}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

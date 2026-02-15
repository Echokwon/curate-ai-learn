import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Shield, ShieldCheck, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserWithRole {
  user_id: string;
  display_name: string | null;
  email: string;
  is_admin: boolean;
}

export const UserManagement = () => {
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      // Get all profiles
      const { data: profiles, error: profileError } = await supabase
        .from('profiles')
        .select('user_id, display_name')
        .order('created_at', { ascending: true });

      if (profileError) throw profileError;

      // Get all admin roles
      const { data: roles, error: roleError } = await supabase
        .from('user_roles')
        .select('user_id, role')
        .eq('role', 'admin');

      if (roleError) throw roleError;

      const adminUserIds = new Set(roles?.map(r => r.user_id) || []);

      // Get emails from auth - we'll use the profile display_name and user_id
      // Since we can't query auth.users directly, we'll show what we have
      const usersWithRoles: UserWithRole[] = (profiles || []).map(p => ({
        user_id: p.user_id,
        display_name: p.display_name,
        email: '', // Will be filled if available
        is_admin: adminUserIds.has(p.user_id),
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

  const toggleAdmin = async (userId: string, currentlyAdmin: boolean) => {
    setTogglingId(userId);
    try {
      if (currentlyAdmin) {
        // Remove admin role
        const { error } = await supabase
          .from('user_roles')
          .delete()
          .eq('user_id', userId)
          .eq('role', 'admin');
        if (error) throw error;
        toast.success('관리자 권한이 해제되었습니다.');
      } else {
        // Add admin role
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
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {users.map(user => {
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
                    <Badge
                      variant={user.is_admin ? 'default' : 'secondary'}
                      className="mt-1"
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
          {users.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              가입된 유저가 없습니다.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

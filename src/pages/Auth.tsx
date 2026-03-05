import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Construction, Lock, Mail, Loader2, ShieldCheck } from "lucide-react";

const Auth = () => {
  const navigate = useNavigate();
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Map simple "admin" credentials to real ones
      const loginEmail = email === "admin" ? "admin@kaec.app" : email;
      const loginPassword = password === "admin" ? "admin!@#456" : password;

      const { data, error } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });
      if (error) {
        toast.error("로그인 실패: " + error.message);
        return;
      }
      if (data.user) {
        toast.success("로그인 성공!");
        navigate("/");
      }
    } catch (error: any) {
      toast.error("오류가 발생했습니다: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>로그인 - KAEC</title>
        <meta name="description" content="KAEC 로그인 페이지" />
      </Helmet>

      <Layout>
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
          {showAdminLogin ? (
            <Card className="w-full max-w-md">
              <CardHeader className="text-center">
                <div className="mx-auto mb-3 h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShieldCheck className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">관리자 로그인</CardTitle>
                <CardDescription>관리자 계정으로 로그인합니다</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">이메일</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="admin-email"
                        type="email"
                        placeholder="admin@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">비밀번호</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="admin-password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    로그인
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full text-muted-foreground"
                    onClick={() => setShowAdminLogin(false)}
                  >
                    돌아가기
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card className="w-full max-w-md text-center">
              <CardHeader>
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <Construction className="h-8 w-8 text-muted-foreground" />
                </div>
                <CardTitle className="text-2xl font-bold">업데이트 예정</CardTitle>
                <CardDescription className="text-base mt-2">
                  로그인 기능은 현재 업데이트 준비 중입니다.
                  <br />
                  빠른 시일 내에 더 나은 서비스로 찾아뵙겠습니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  문의사항은 Contact 페이지를 이용해주세요.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-muted-foreground"
                  onClick={() => setShowAdminLogin(true)}
                >
                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                  관리자 로그인
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </Layout>
    </>
  );
};

export default Auth;

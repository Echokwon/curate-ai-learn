import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Construction } from "lucide-react";

const Auth = () => {
  return (
    <>
      <Helmet>
        <title>로그인 - KAEC</title>
        <meta name="description" content="KAEC 로그인 페이지" />
      </Helmet>

      <Layout>
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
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
            <CardContent>
              <p className="text-sm text-muted-foreground">
                문의사항은 Contact 페이지를 이용해주세요.
              </p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    </>
  );
};

export default Auth;

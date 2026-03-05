import { useLocation, Link } from "react-router-dom";
import { Construction, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center px-4">
        <Construction className="h-16 w-16 text-primary mx-auto mb-6" />
        <h1 className="mb-2 text-3xl font-bold text-foreground">업데이트 예정</h1>
        <p className="mb-6 text-lg text-muted-foreground">
          이 페이지는 현재 준비 중입니다.<br />곧 새로운 콘텐츠로 찾아뵙겠습니다.
        </p>
        <Link to="/">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            홈으로 돌아가기
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

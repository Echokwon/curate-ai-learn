import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useLiveSettings } from "@/hooks/useLiveSettings";
import { Radio } from "lucide-react";

const todayKey = () => {
  const d = new Date();
  return `kaec_live_dismissed_${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

export const LiveNotificationDialog = () => {
  const { isAuthenticated } = useAuth();
  const { data: live } = useLiveSettings(isAuthenticated);
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    if (!live?.is_live) return;
    if (location.pathname === "/live-class") return;
    if (localStorage.getItem(todayKey())) return;
    setOpen(true);
  }, [isAuthenticated, live?.is_live, location.pathname]);

  const handleWatch = () => {
    setOpen(false);
    navigate("/live-class");
  };

  const handleDismiss = () => {
    localStorage.setItem(todayKey(), "1");
    setOpen(false);
  };

  if (!live?.is_live) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500 text-white text-xs font-bold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
              </span>
              LIVE
            </span>
            <Radio className="w-4 h-4 text-primary" />
          </div>
          <DialogTitle>라이브 강의 진행 중</DialogTitle>
          <DialogDescription>
            {live.title || "회원 전용 라이브 강의가 진행 중입니다."}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:gap-2">
          <Button variant="outline" onClick={handleDismiss}>
            오늘 그만 보기
          </Button>
          <Button onClick={handleWatch}>시청하기</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

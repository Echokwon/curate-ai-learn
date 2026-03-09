import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Button
      size="icon"
      variant="secondary"
      className="fixed bottom-24 right-4 z-40 h-10 w-10 rounded-full shadow-lg border border-border md:bottom-6"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="상단으로 이동"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
};

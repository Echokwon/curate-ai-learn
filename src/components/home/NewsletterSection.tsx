import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .upsert({ email }, { onConflict: "email" });

      if (error) throw error;

      toast.success("구독 신청이 완료되었습니다!", {
        description: "매주 KAEC의 AI 추천 콘텐츠를 받아보세요.",
      });
      setEmail("");
    } catch (error: any) {
      toast.error("구독 신청에 실패했습니다.", {
        description: "잠시 후 다시 시도해주세요.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="py-12 md:py-16 bg-background">
      <div className="container-kaec">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center">
              <Mail className="h-7 w-7 text-accent" />
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            주간 AI 추천 뉴스레터
          </h2>
          <p className="text-muted-foreground mb-8">
            매주 KAEC가 엄선한 AI 학습 콘텐츠를 이메일로 받아보세요.
            <br className="hidden sm:block" />
            놓치면 안 되는 핵심 영상만 골라드립니다.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="이메일 주소를 입력하세요"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {isSubmitting ? "신청 중..." : "무료 구독"}
            </Button>
          </form>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-accent" />
              무료 구독
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-accent" />
              언제든 해지 가능
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-accent" />
              스팸 없음
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

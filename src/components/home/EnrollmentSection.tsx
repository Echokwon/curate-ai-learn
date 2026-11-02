import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const EnrollmentSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    otherCourse: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.course || (form.course === "기타" && !form.otherCourse.trim())) {
      toast.error("이름, 연락처, 관심 과정을 입력해주세요.");
      return;
    }
    const selectedCourse = form.course === "기타" ? form.otherCourse.trim() : form.course;
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("contact_inquiries").insert({
        name: form.name,
        phone: form.phone,
        email: form.email || "미입력",
        inquiry_type: `교육상담 - ${selectedCourse}`,
        message: form.message || "교육 상담 요청",
      });
      if (error) throw error;
      toast.success("상담 신청이 완료되었습니다. 빠른 시일 내 연락드리겠습니다.");
      setForm({ name: "", phone: "", email: "", course: "", otherCourse: "", message: "" });
    } catch {
      toast.error("신청 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24 gradient-navy" id="enrollment">
      <div className="container-kaec">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div className="text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">교육 상담 · 문의</h2>
            <p className="text-white/60 mb-8 text-base leading-relaxed">
              AI 교육에 관심이 있으시다면 편하게 문의해 주세요.
              <br />
              전문 상담원이 맞춤형 과정을 안내해 드립니다.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-white/50 text-xs">전화 문의</p>
                  <p className="text-white font-medium">010-3490-2721</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-white/50 text-xs">이메일</p>
                  <p className="text-white font-medium">jjk2469@naver.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="text-white space-y-4 rounded-2xl border border-white/10 p-8">
            <h3 className="text-xl font-bold">온라인 상담 신청은 준비중입니다</h3>
            <p>현재는 전화 또는 이메일로 상담을 신청해 주세요.</p>
            <a className="block underline" href="tel:01034902721">전화 상담: 010-3490-2721</a>
            <a className="block underline" href="mailto:jjk2469@naver.com">이메일 상담: jjk2469@naver.com</a>
          </div>
          <form
            hidden
            onSubmit={handleSubmit}
            className="hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white/80">이름 *</Label>
                <Input
                  placeholder="홍길동"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white/80">연락처 *</Label>
                <Input
                  placeholder="010-0000-0000"
                  value={form.phone}
                  onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">이메일</Label>
              <Input
                type="email"
                placeholder="email@example.com"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white/80">관심 과정 *</Label>
              <Select
                value={form.course}
                onValueChange={(v) =>
                  setForm((prev) => ({ ...prev, course: v, otherCourse: v === "기타" ? prev.otherCourse : "" }))
                }
              >
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="과정을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AI CEO 최고위과정">AI CEO 최고위과정</SelectItem>
                  <SelectItem value="AI 실무 활용과정">AI 실무 활용과정</SelectItem>
                  <SelectItem value="AI 차세대리더과정">AI 차세대리더과정</SelectItem>
                  <SelectItem value="기업 맞춤 AI교육">기업 맞춤 AI교육</SelectItem>
                  <SelectItem value="기타">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {form.course === "기타" && (
              <div className="space-y-2">
                <Label className="text-white/80">관심 과정 직접 입력 *</Label>
                <Input
                  placeholder="관심 있는 교육 과정을 자유롭게 입력해주세요"
                  value={form.otherCourse}
                  onChange={(e) => setForm((prev) => ({ ...prev, otherCourse: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30"
                  autoFocus
                />
              </div>
            )}
            <div className="space-y-2">
              <Label className="text-white/80">문의 내용</Label>
              <Textarea
                placeholder="궁금하신 내용을 입력해주세요"
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/30 min-h-[100px]"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gold text-primary-foreground hover:bg-gold/90 font-bold py-6"
            >
              <Send className="w-4 h-4 mr-2" />
              {isSubmitting ? "신청 중..." : "상담 신청하기"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

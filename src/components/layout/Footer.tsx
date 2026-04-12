import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import kaecLogo from "@/assets/kaec-logo.png";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container-kaec py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src={kaecLogo}
                alt="울산AI에듀센터"
                className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              울산에서 시작하는 AI 혁신
              <br />
              당신의 AI 역량을 키워드립니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/courses" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  과정소개
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI뉴스
                </Link>
              </li>
              <li>
                <Link to="/alumni" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  원우회
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  입학신청
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">교육 과정</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/courses/ceo" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI CEO 최고위과정
                </Link>
              </li>
              <li>
                <Link to="/courses/practical" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI 실무 활용과정
                </Link>
              </li>
              <li>
                <Link to="/courses/leader" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI 차세대리더과정
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  기업 맞춤 AI교육
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">문의</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                052-000-0000
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText("info@ulsan-ai.kr");
                  toast.success("이메일이 복사되었습니다");
                }}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                <Mail className="h-4 w-4" />
                info@ulsan-ai.kr
              </button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                울산광역시 남구
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              © 2026 울산AI에듀센터. All rights reserved.
            </p>
            <div className="flex gap-4">
              <Link to="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                개인정보처리방침
              </Link>
              <Link to="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

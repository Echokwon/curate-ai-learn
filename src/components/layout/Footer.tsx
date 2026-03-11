import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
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
                alt="KAEC 한국AI에듀센터"
                className="h-12 w-auto object-contain" />
              
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI 공부, 여기서부터 시작하세요.
              <br />
              당신의 AI 학습 여정을 함께합니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/roadmap" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  학습 로드맵
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  카테고리 탐색
                </Link>
              </li>
              <li>
                <Link to="/weekly" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  주간 추천
                </Link>
              </li>
              <li>
                <Link to="/subscribe" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  구독 안내
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">지원</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  교육·컨설팅 문의
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  KAEC 소개
                </Link>
              </li>
              <li>
                <Link to="/#newsletter" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  뉴스레터 구독
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">문의</h3>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText("kaeckwon@gmail.com");
                  toast.success("이메일이 복사되었습니다");
                }}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                
                <Mail className="h-4 w-4" />
                kaeckwon@gmail.com
              </button>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                
                <MessageCircle className="h-4 w-4" />
                카카오톡 문의
              </a>
            </div>
          </div>
        </div>

        {/* Trust Notice */}
        <div className="mt-8 p-4 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-xs text-muted-foreground text-center">
            본 서비스는 개인정보를 판매하지 않으며, 더 나은 추천을 위해 익명화된 이용 데이터를 활용합니다.{" "}
            <Link to="/privacy" className="text-primary hover:underline">
              자세히 알아보기
            </Link>
          </p>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              © 2026 KAEC. All rights reserved.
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
    </footer>);

};
import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="container-kaec py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                K
              </div>
              <span className="font-bold text-xl text-foreground">KAEC</span>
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
                <Link to="/consulting" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  교육·컨설팅 문의
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  KAEC 소개
                </Link>
              </li>
              <li>
                <Link to="/newsletter" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  뉴스레터 구독
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">문의</h3>
            <div className="space-y-3">
              <a
                href="mailto:contact@kaec.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                contact@kaec.ai
              </a>
              <a
                href="#"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                카카오톡 문의
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-border">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              © 2024 KAEC. All rights reserved.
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

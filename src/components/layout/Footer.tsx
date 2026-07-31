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
                alt="한국AI에듀센터"
                className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI 교육의 새로운 기준
              <br />
              한국AI에듀센터
            </p>
          </div>

          {/* 지점 안내 */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">지점 안내</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/yongin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  용인점
                </Link>
              </li>
              <li>
                <Link to="/ulsan" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  울산점
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/news" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  AI뉴스
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  전체 서비스
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  문의하기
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
                031-000-0000 (용인)
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                052-000-0000 (울산)
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText("info@kaec.kr");
                  toast.success("이메일이 복사되었습니다");
                }}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                <Mail className="h-4 w-4" />
                info@kaec.kr
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-border">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              © 2026 한국AI에듀센터 (Korea AI Education Center). All rights reserved.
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

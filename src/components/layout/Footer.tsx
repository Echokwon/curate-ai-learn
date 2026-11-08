import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./kaec-shell.css";

export const Footer = () => (
  <footer className="kaec-footer">
    <div className="kaec-shell-container">
      <div className="kaec-footer-top">
        <div className="kaec-footer-statement">
          <span className="kaec-footer-eyebrow">KOREA AI EDUCATION CENTER</span>
          <p>
            가능성을 배우고,
            <br />
            내일을 만듭니다.
          </p>
        </div>
        <nav aria-label="하단 메뉴" className="kaec-footer-nav">
          <span className="kaec-footer-eyebrow">EXPLORE</span>
          <Link to="/#courses">
            교육 과정 <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/news">
            AI 인사이트 <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/instructor">
            강사 소개 <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/services">
            전체 서비스 <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </nav>
        <div className="kaec-footer-contact">
          <span className="kaec-footer-eyebrow">LET’S TALK</span>
          <a href="tel:01034902721">
            010-3490-2721 <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href="mailto:jjk2469@naver.com">
            jjk2469@naver.com <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <p>교육 · 기업 워크숍 · AI 컨설팅</p>
        </div>
      </div>
      <div className="kaec-footer-wordmark" aria-hidden="true">
        KAEC<span>↗</span>
      </div>
      <div className="kaec-footer-bottom">
        <p>© {new Date().getFullYear()} 한국AI에듀센터. All rights reserved.</p>
        <div>
          <Link to="/privacy">개인정보처리방침</Link>
          <Link to="/terms">이용약관</Link>
        </div>
        <span className="kaec-footer-location">
          <span aria-hidden="true" /> MADE FOR WHAT’S NEXT.
        </span>
      </div>
    </div>
  </footer>
);

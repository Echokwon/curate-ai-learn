import { Link } from "react-router-dom";
import { ArrowLeft, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import kaecLogo from "@/assets/kaec-logo.png";

interface BranchHeaderProps {
  branchName: string;
}

const navItems = [
  { label: "홈", href: "/" },
  { label: "과정소개", href: "#courses" },
  { label: "AI뉴스", href: "/news" },
  { label: "교육실적", href: "#records" },
  { label: "문의하기", href: "#enrollment" },
  { label: "강사소개", href: "/instructor" },
  { label: "회사소개", href: "/about" },
];

export const BranchHeader = ({ branchName }: BranchHeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-kaec flex items-center justify-between h-16">
        {/* Left: Back button */}
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[#B8923A] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">지점 선택</span>
        </Link>

        {/* Center: Logo + Branch */}
        <Link to="/" className="flex items-center gap-2">
          <img src={kaecLogo} alt="한국AI에듀센터" className="h-8 w-auto" />
          <span className="text-foreground font-bold text-sm md:text-base">
            한국AI에듀센터 <span className="text-[#B8923A]">{branchName}</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) =>
            item.href.startsWith("#") ? (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-sm text-muted-foreground hover:text-[#B8923A] transition-colors"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm text-muted-foreground hover:text-[#B8923A] transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {navItems.map((item) =>
            item.href.startsWith("#") ? (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left text-sm text-muted-foreground hover:text-[#B8923A] py-2"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-muted-foreground hover:text-[#B8923A] py-2"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
};

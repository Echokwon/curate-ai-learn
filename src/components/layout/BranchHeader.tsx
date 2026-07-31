import { Link } from "react-router-dom";
import { ArrowLeft, Menu, X, User, LogOut, Settings, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import kaecLogo from "@/assets/kaec-logo.png";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface BranchHeaderProps {
  branchName: string;
}

const navItems = [
  { label: "홈", href: "/" },
  { label: "AI뉴스", href: "/news" },
  { label: "라이브", href: "/live-class" },
  { label: "교육실적", href: "#records" },
  { label: "문의하기", href: "#enrollment" },
  { label: "강사소개", href: "/instructor" },
  { label: "회사소개", href: "/about" },
];

export const BranchHeader = ({ branchName }: BranchHeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, signOut, loading } = useAuth();

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#")) {
      const el = document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getUserInitial = () => {
    const name = user?.user_metadata?.full_name || user?.email || "U";
    return name.charAt(0).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container-kaec flex items-center justify-between h-16 gap-4">
        {/* Left: Back button */}
        <Link
          to="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">지점 선택</span>
        </Link>

        {/* Center: Logo + Branch */}
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <img src={kaecLogo} alt="한국AI에듀센터" className="h-8 w-auto" />
          <span className="text-foreground font-bold text-sm md:text-base truncate">
            한국AI에듀센터 <span className="text-primary">{branchName}</span>
          </span>
        </Link>

        {/* Right: Nav + Auth */}
        <div className="flex items-center gap-4">
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-5">
            {navItems.map((item) =>
              item.href.startsWith("#") ? (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Auth (Desktop) */}
          <div className="hidden md:flex items-center">
            {loading ? (
              <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {getUserInitial()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      {user?.user_metadata?.full_name && (
                        <p className="font-medium">{user.user_metadata.full_name}</p>
                      )}
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/mypage">
                      <User className="mr-2 h-4 w-4" />
                      마이페이지
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/saved-videos">
                      <Bookmark className="mr-2 h-4 w-4" />
                      저장한 영상
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to="/cms">
                          <Settings className="mr-2 h-4 w-4" />
                          관리자 설정
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()} className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/auth">
                  <User className="w-4 h-4 mr-1" />
                  로그인
                </Link>
              </Button>
            )}
          </div>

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
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          {navItems.map((item) =>
            item.href.startsWith("#") ? (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left text-sm text-muted-foreground hover:text-primary py-2"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm text-muted-foreground hover:text-primary py-2"
              >
                {item.label}
              </Link>
            )
          )}

          <div className="border-t border-border pt-3 space-y-2">
            {isAuthenticated ? (
              <>
                <p className="text-xs text-muted-foreground px-1">{user?.email}</p>
                <Link
                  to="/mypage"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary py-2"
                >
                  <User className="w-4 h-4" /> 마이페이지
                </Link>
                {isAdmin && (
                  <Link
                    to="/cms"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary py-2"
                  >
                    <Settings className="w-4 h-4" /> 관리자 설정
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    signOut();
                  }}
                  className="flex items-center gap-2 text-sm text-destructive hover:opacity-80 py-2 w-full text-left"
                >
                  <LogOut className="w-4 h-4" /> 로그아웃
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 text-sm bg-primary text-primary-foreground hover:bg-primary/90 rounded-md py-2 font-medium"
              >
                <User className="w-4 h-4" /> 로그인
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

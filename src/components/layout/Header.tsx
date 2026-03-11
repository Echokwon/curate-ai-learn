import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, ChevronDown, Settings, Sparkles, Sun, Moon, Bookmark, Search } from "lucide-react";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import kaecLogo from "@/assets/kaec-logo.png";
import { useTheme } from "@/hooks/useTheme";
import { SearchDialog } from "./SearchDialog";

const topNavItems = [
  { label: "Home", href: "/" },
  { label: "학습 로드맵", href: "/roadmap" },
  { label: "카테고리", href: "/categories" },
  { label: "AI News", href: "/news" },
];

const aiHubItems = [
  { label: "AI 가이드", href: "/blog" },
  { label: "AI 관련 사이트", href: "/ai-tools-guide" },
  { label: "AI 도구 추천", href: "/ai-tools-recommend" },
  { label: "AI 체험관", href: "/ai-playground" },
  { label: "프롬프트 라이브러리", href: "/prompt-library" },
];

const aboutItems = [
  { label: "교육·컨설팅", href: "/consulting" },
  { label: "창업·창직", href: "/startup-career" },
  { label: "소개", href: "/about" },
];

const allNavItems = [
  ...topNavItems,
  ...aiHubItems,
  { label: "KAEC 라디오", href: "/radio" },
  ...aboutItems,
];

const adminSubItems = [
  { label: "CMS 대시보드", href: "/cms", icon: Settings },
  { label: "AI추천 영상", href: "/ai-recommendations", icon: Sparkles },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, signOut, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // allNavItems used for mobile menu

  const handleSignOut = async () => {
    await signOut();
    window.scrollTo(0, 0);
  };

  const getUserInitial = () => {
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return "U";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-kaec">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
            <img 
              src={kaecLogo} 
              alt="KAEC 한국AI에듀센터" 
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-0.5">
            {topNavItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => window.scrollTo(0, 0)}
                className={cn(
                  "px-2.5 py-2 text-sm font-medium rounded-md transition-colors",
                  location.pathname === item.href
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                {item.label}
              </Link>
            ))}
            {/* AI 허브 드롭다운 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "px-2.5 py-2 text-sm font-medium rounded-md transition-colors inline-flex items-center gap-1",
                    aiHubItems.some(i => location.pathname === i.href)
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  AI 허브
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                {aiHubItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="cursor-pointer">
                    <Link to={item.href} onClick={() => window.scrollTo(0, 0)}>
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {/* KAEC 라디오 */}
            <Link
              to="/radio"
              onClick={() => window.scrollTo(0, 0)}
              className={cn(
                "px-2.5 py-2 text-sm font-medium rounded-md transition-colors",
                location.pathname === "/radio"
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              KAEC 라디오
            </Link>
            {/* About 드롭다운 */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={cn(
                    "px-2.5 py-2 text-sm font-medium rounded-md transition-colors inline-flex items-center gap-1",
                    aboutItems.some(i => location.pathname === i.href)
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  About
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                {aboutItems.map((item) => (
                  <DropdownMenuItem key={item.href} asChild className="cursor-pointer">
                    <Link to={item.href} onClick={() => window.scrollTo(0, 0)}>
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {isAdmin && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "px-3 py-2 text-sm font-medium rounded-md transition-colors inline-flex items-center gap-1",
                      adminSubItems.some(i => location.pathname === i.href)
                        ? "text-primary bg-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    관리자
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-44">
                  {adminSubItems.map((item) => (
                    <DropdownMenuItem key={item.href} asChild className="cursor-pointer">
                      <Link to={item.href} onClick={() => window.scrollTo(0, 0)}>
                        <item.icon className="mr-2 h-4 w-4" />
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* CTA Button & Auth (Desktop) */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setSearchOpen(true)}
              className="h-9 w-9"
              aria-label="검색"
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={toggleTheme}
              className="h-9 w-9"
              aria-label="테마 전환"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
            <Button size="sm" variant="outline" asChild>
              <Link to="/contact-select" onClick={() => window.scrollTo(0, 0)}>문의</Link>
            </Button>
            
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
                    <Link to="/mypage" onClick={() => window.scrollTo(0, 0)}>
                      <User className="mr-2 h-4 w-4" />
                      마이페이지
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link to="/saved-videos" onClick={() => window.scrollTo(0, 0)}>
                      <Bookmark className="mr-2 h-4 w-4" />
                      저장한 영상
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <Link to="/auth" onClick={() => window.scrollTo(0, 0)}>
                  <User className="w-4 h-4 mr-1" />
                  로그인
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 animate-fade-in">
            <nav className="flex flex-col gap-1">
              {topNavItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}
                  className={cn(
                    "px-4 py-3 text-base font-medium rounded-lg transition-colors",
                    location.pathname === item.href
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {item.label}
                </Link>
              ))}
              {/* AI 허브 그룹 - Collapsible */}
              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-base font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary group">
                  AI 허브
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  {aiHubItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}
                      className={cn(
                        "pl-8 pr-4 py-3 text-base font-medium rounded-lg transition-colors block",
                        location.pathname === item.href
                          ? "text-primary bg-primary/5"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
              {/* KAEC 라디오 */}
              <Link
                to="/radio"
                onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}
                className={cn(
                  "px-4 py-3 text-base font-medium rounded-lg transition-colors",
                  location.pathname === "/radio"
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                KAEC 라디오
              </Link>
              {/* About 그룹 - Collapsible */}
              <Collapsible>
                <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 text-base font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-secondary group">
                  About
                  <ChevronDown className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  {aboutItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => { setMobileMenuOpen(false); window.scrollTo(0, 0); }}
                      className={cn(
                        "pl-8 pr-4 py-3 text-base font-medium rounded-lg transition-colors block",
                        location.pathname === item.href
                          ? "text-primary bg-primary/5"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
              {isAdmin && (
                <>
                  <div className="px-4 pt-3 pb-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">관리자</p>
                  </div>
                  {adminSubItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        window.scrollTo(0, 0);
                      }}
                      className={cn(
                        "px-4 py-3 text-base font-medium rounded-lg transition-colors flex items-center gap-2",
                        location.pathname === item.href
                          ? "text-primary bg-primary/5"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  ))}
                </>
              )}
            </nav>
            <div className="flex flex-col gap-2 mt-4 px-4">
              <Button variant="outline" onClick={toggleTheme} className="w-full">
                {theme === "light" ? <Moon className="h-4 w-4 mr-2" /> : <Sun className="h-4 w-4 mr-2" />}
                {theme === "light" ? "다크모드" : "라이트모드"}
              </Button>
              <Button variant="outline" asChild>
                <Link to="/contact-select" onClick={() => {
                  setMobileMenuOpen(false);
                  window.scrollTo(0, 0);
                }}>
                  문의
                </Link>
              </Button>
              
              {isAuthenticated ? (
                <>
                  <Button variant="outline" asChild>
                    <Link to="/mypage" onClick={() => {
                      setMobileMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}>
                      <User className="w-4 h-4 mr-2" />
                      마이페이지
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/saved-videos" onClick={() => {
                      setMobileMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}>
                      <Bookmark className="w-4 h-4 mr-2" />
                      저장한 영상
                    </Link>
                  </Button>
                  <Button variant="destructive" onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}>
                    <LogOut className="w-4 h-4 mr-2" />
                    로그아웃
                  </Button>
                </>
              ) : (
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                  <Link to="/auth" onClick={() => {
                    setMobileMenuOpen(false);
                    window.scrollTo(0, 0);
                  }}>
                    <User className="w-4 h-4 mr-2" />
                    로그인
                  </Link>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
};

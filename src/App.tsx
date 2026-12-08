import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from "react-router-dom";

const RedirectLegacyCourse = () => {
  const { courseSlug } = useParams();
  return <Navigate to={`/course/${courseSlug}`} replace />;
};
import { HelmetProvider } from "react-helmet-async";
import { ScrollToTop } from "./components/ScrollToTop";
import { RequireAdmin } from "./components/auth/RequireAdmin";
import { lazy, Suspense } from "react";
import { RadioPlayerProvider } from "./contexts/RadioPlayerContext";
import BranchPage from "./pages/BranchPage";
import Preparing from "./pages/Preparing";

// Keep the landing page immediate; load the rest only when a visitor opens it.
const Index = lazy(() => import("./pages/Index"));
const VideoDetail = lazy(() => import("./pages/VideoDetail"));
const VideoEdit = lazy(() => import("./pages/VideoEdit"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const Categories = lazy(() => import("./pages/Categories"));
const AiRecommendations = lazy(() => import("./pages/AiRecommendations"));
const AdminCenter = lazy(() => import("./pages/AdminCenter"));
const About = lazy(() => import("./pages/About"));
const Consulting = lazy(() => import("./pages/Consulting"));
const StartupCareer = lazy(() => import("./pages/StartupCareer"));
const Contact = lazy(() => import("./pages/Contact"));
const ContactSelect = lazy(() => import("./pages/ContactSelect"));
const InquiryBoard = lazy(() => import("./pages/InquiryBoard"));
const InquiryDetail = lazy(() => import("./pages/InquiryDetail"));
const News = lazy(() => import("./pages/News"));
const NewsDetail = lazy(() => import("./pages/NewsDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const BlogWrite = lazy(() => import("./pages/BlogWrite"));
const AiPlayground = lazy(() => import("./pages/AiPlayground"));
const AiPlaygroundPlay = lazy(() => import("./pages/AiPlaygroundPlay"));
const AiPlaygroundWrite = lazy(() => import("./pages/AiPlaygroundWrite"));
const CeoColumnWrite = lazy(() => import("./pages/CeoColumnWrite"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Auth = lazy(() => import("./pages/Auth"));
const MyPage = lazy(() => import("./pages/MyPage"));
const SavedVideos = lazy(() => import("./pages/SavedVideos"));
const NotFound = lazy(() => import("./pages/NotFound"));
const PromptLibrary = lazy(() => import("./pages/PromptLibrary"));
const AiToolsGuide = lazy(() => import("./pages/AiToolsGuide"));
const AiToolsRecommend = lazy(() => import("./pages/AiToolsRecommend"));
const Glossary = lazy(() => import("./pages/Glossary"));
const Radio = lazy(() => import("./pages/Radio"));
const AiMarketing = lazy(() => import("./pages/AiMarketing"));
const ServicesHub = lazy(() => import("./pages/ServicesHub"));
const CourseDetail = lazy(() => import("./pages/CourseDetail"));
const Instructor = lazy(() => import("./pages/Instructor"));
const B2BLanding = lazy(() => import("./pages/B2BLanding"));
const LiveClass = lazy(() => import("./pages/LiveClass"));
const AIStartupBuilder = lazy(() => import("./pages/AIStartupBuilder"));
const ExperienceHub = lazy(() => import("./pages/ExperienceHub"));
const AiStudio = lazy(() => import("./pages/AiStudio"));
const CeoProgram = lazy(() => import("./pages/CeoProgram"));

const PageLoading = () => (
  <main className="min-h-[60vh] flex items-center justify-center bg-background px-6" aria-busy="true">
    <div role="status" aria-live="polite" className="text-center space-y-4">
      <p className="text-3xl font-bold tracking-tight text-foreground" aria-hidden="true">KAEC.</p>
      <p className="text-sm text-muted-foreground">페이지를 불러오고 있습니다.</p>
    </div>
  </main>
);

const PreparationGate = ({ children }: { children: React.ReactNode }) => {
  const { pathname: path } = useLocation();
  // The admin screen (/cms) and the CEO column editor are open again behind Cloudflare Access.
  const adminOpen = /^\/news\/ceo-column\/write(\/|$)/.test(path);
  const unavailable = /^\/(auth|mypage|saved-videos|startup|contact|contact-select|live-class)(\/|$)/.test(path)
    || (!adminOpen && /\/(write|edit)(\/|$)/.test(path));
  return unavailable ? <Preparing /> : <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <RadioPlayerProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <PreparationGate><Suspense fallback={<PageLoading />}><Routes>
              <Route path="/" element={<BranchPage branch="ulsan" />} />
              <Route path="/ulsan" element={<Navigate to="/" replace />} />
              <Route path="/yongin" element={<Navigate to="/" replace />} />
              <Route path="/suji" element={<Navigate to="/" replace />} />
              <Route path="/course/:courseSlug" element={<CourseDetail />} />
              <Route path="/:branch/course/:courseSlug" element={<RedirectLegacyCourse />} />
              <Route path="/video/:id" element={<VideoDetail />} />
              <Route path="/video/:id/edit" element={<VideoEdit />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/ai-recommendations" element={<AiRecommendations />} />
              <Route path="/news" element={<News />} />
              <Route
                path="/news/ceo-column/write"
                element={
                  <RequireAdmin>
                    <CeoColumnWrite />
                  </RequireAdmin>
                }
              />
              <Route
                path="/news/ceo-column/write/:id"
                element={
                  <RequireAdmin>
                    <CeoColumnWrite />
                  </RequireAdmin>
                }
              />
              <Route path="/news/:id" element={<NewsDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route
                path="/blog/write"
                element={
                  <RequireAdmin>
                    <BlogWrite />
                  </RequireAdmin>
                }
              />
              <Route
                path="/blog/write/:id"
                element={
                  <RequireAdmin>
                    <BlogWrite />
                  </RequireAdmin>
                }
              />
              <Route path="/ai-playground" element={<AiPlayground />} />
              <Route path="/ai-playground/:id" element={<AiPlaygroundPlay />} />
              <Route
                path="/ai-playground/write"
                element={
                  <RequireAdmin>
                    <AiPlaygroundWrite />
                  </RequireAdmin>
                }
              />
              <Route
                path="/ai-playground/write/:id"
                element={
                  <RequireAdmin>
                    <AiPlaygroundWrite />
                  </RequireAdmin>
                }
              />
              <Route
                path="/cms"
                element={
                  <RequireAdmin>
                    <AdminCenter />
                  </RequireAdmin>
                }
              />
              <Route path="/about" element={<About />} />
              <Route path="/consulting" element={<Consulting />} />
              <Route path="/startup-career" element={<StartupCareer />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/contact-select" element={<ContactSelect />} />
              <Route path="/inquiry-board" element={<InquiryBoard />} />
              <Route path="/inquiry/:id" element={<InquiryDetail />} />
              <Route path="/prompt-library" element={<PromptLibrary />} />
              <Route path="/ai-tools-guide" element={<AiToolsGuide />} />
              <Route path="/ai-tools-recommend" element={<AiToolsRecommend />} />
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/mypage" element={<MyPage />} />
              <Route path="/saved-videos" element={<SavedVideos />} />
              <Route path="/radio" element={<Radio />} />
              <Route path="/ai-marketing" element={<AiMarketing />} />
              <Route path="/services" element={<ServicesHub />} />
              <Route path="/instructor" element={<Instructor />} />
              <Route path="/b2b" element={<B2BLanding />} />
              <Route path="/live-class" element={<LiveClass />} />
              <Route path="/startup" element={<AIStartupBuilder />} />
              <Route path="/experience" element={<ExperienceHub />} />
              <Route path="/ai-studio" element={<AiStudio />} />
              <Route path="/ceo-program" element={<CeoProgram />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes></Suspense></PreparationGate>
          </BrowserRouter>
        </TooltipProvider>
      </RadioPlayerProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

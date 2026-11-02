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
import Index from "./pages/Index";
import VideoDetail from "./pages/VideoDetail";
import VideoEdit from "./pages/VideoEdit";
import Roadmap from "./pages/Roadmap";
import Categories from "./pages/Categories";
import AiRecommendations from "./pages/AiRecommendations";
import CmsDashboard from "./pages/CmsDashboard";
import About from "./pages/About";
import Consulting from "./pages/Consulting";
import StartupCareer from "./pages/StartupCareer";
import Contact from "./pages/Contact";
import ContactSelect from "./pages/ContactSelect";
import InquiryBoard from "./pages/InquiryBoard";
import InquiryDetail from "./pages/InquiryDetail";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import BlogWrite from "./pages/BlogWrite";
import AiPlayground from "./pages/AiPlayground";
import AiPlaygroundPlay from "./pages/AiPlaygroundPlay";
import AiPlaygroundWrite from "./pages/AiPlaygroundWrite";
import CeoColumnWrite from "./pages/CeoColumnWrite";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Auth from "./pages/Auth";
import MyPage from "./pages/MyPage";
import SavedVideos from "./pages/SavedVideos";
import NotFound from "./pages/NotFound";
import PromptLibrary from "./pages/PromptLibrary";
import AiToolsGuide from "./pages/AiToolsGuide";
import AiToolsRecommend from "./pages/AiToolsRecommend";
import Glossary from "./pages/Glossary";
import { RequireAdmin } from "./components/auth/RequireAdmin";
import { Suspense } from "react";
import { RadioPlayerProvider } from "./contexts/RadioPlayerContext";
import Radio from "./pages/Radio";
import AiMarketing from "./pages/AiMarketing";
import ServicesHub from "./pages/ServicesHub";
import BranchPage from "./pages/BranchPage";
import CourseDetail from "./pages/CourseDetail";
import Instructor from "./pages/Instructor";
import B2BLanding from "./pages/B2BLanding";
import LiveClass from "./pages/LiveClass";
import AIStartupBuilder from "./pages/AIStartupBuilder";
import Preparing from "./pages/Preparing";

const PreparationGate = ({ children }: { children: React.ReactNode }) => {
  const { pathname: path } = useLocation();
  const unavailable = /^\/(auth|cms|mypage|saved-videos|startup|contact|contact-select|inquiry-board|inquiry|live-class)(\/|$)/.test(path)
    || /\/(write|edit)(\/|$)/.test(path);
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
            <PreparationGate><Routes>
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
                    <CmsDashboard />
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
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes></PreparationGate>
          </BrowserRouter>
        </TooltipProvider>
      </RadioPlayerProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import VideoDetail from "./pages/VideoDetail";
import VideoEdit from "./pages/VideoEdit";
import Roadmap from "./pages/Roadmap";
import Categories from "./pages/Categories";
import AiRecommendations from "./pages/AiRecommendations";
import CmsDashboard from "./pages/CmsDashboard";
import About from "./pages/About";
import Consulting from "./pages/Consulting";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/video/:id" element={<VideoDetail />} />
          <Route path="/video/:id/edit" element={<VideoEdit />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/ai-recommendations" element={<AiRecommendations />} />
          <Route path="/cms" element={<CmsDashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/consulting" element={<Consulting />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import HSKLevel from "./pages/HSKLevel";
import Grammar from "./pages/Grammar";
import MockExams from "./pages/MockExams";
import MockExamsLevel from "./pages/MockExamsLevel";
import MockExamPractice from "./pages/MockExamPractice";
import SavedWords from "./pages/SavedWords";
import Flashcards from "./pages/Flashcards";
import Vocabulary from "./pages/Vocabulary";
import VocabularyLevel from "./pages/VocabularyLevel";
import Auth from "./pages/Auth";
import Conversations from "./pages/Conversations";
import News from "./pages/News";
import ConversationLevel from "./pages/ConversationLevel";
import ConversationPractice from "./pages/ConversationPractice";

import Dictation from "./pages/Dictation";
import ExploreChina from "./pages/ExploreChina";
import OAuthConsent from "./pages/OAuthConsent";
import PinyinChart from "./pages/PinyinChart";
import StyleGuide from "./pages/StyleGuide";
import Landing from "./pages/Landing";
import DemoKarl from "./pages/DemoKarl";



import NotFound from "./pages/NotFound";
import StudyToolsLayer from "./components/StudyToolsLayer";
import { ChineseDecorBackdrop } from "./components/ChineseDecor";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { initSavedWords } from "./lib/savedWords";

const queryClient = new QueryClient();

const SavedWordsBootstrap = () => {
  const { user, loading } = useAuth();
  useEffect(() => {
    if (loading) return;
    initSavedWords(user?.id ?? null);
  }, [user, loading]);
  return null;
};

const PreviewTokenBridge = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    const currentToken = url.searchParams.get("__lovable_token");
    const storedToken = sessionStorage.getItem("hskhub:preview-token");

    if (currentToken) {
      sessionStorage.setItem("hskhub:preview-token", currentToken);
      return;
    }

    if (!storedToken) return;

    const params = new URLSearchParams(location.search);
    if (params.get("__lovable_token") === storedToken) return;

    params.set("__lovable_token", storedToken);
    navigate(
      {
        pathname: location.pathname,
        search: `?${params.toString()}`,
        hash: location.hash,
      },
      { replace: true }
    );
  }, [location.pathname, location.search, location.hash, navigate]);

  return null;
};

const SITE_ORIGIN = "https://naniehsk.com";

/** Canonical URL per route on the production domain (one SPA index.html serves every path). */
const CanonicalLink = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = SITE_ORIGIN + (pathname === "/" ? "/" : pathname.replace(/\/+$/, ""));
  }, [pathname]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ChineseDecorBackdrop />
        <AuthProvider>
          <PreviewTokenBridge />
          <CanonicalLink />
          <SavedWordsBootstrap />
          <StudyToolsLayer />
          <Routes>
            <Route path="/" element={<DemoKarl />} />
            <Route path="/demo/cu" element={<Landing />} />
            <Route path="/demo/hatch" element={<Landing variant="hatch" />} />
            <Route path="/demo/karl" element={<DemoKarl />} />
            <Route path="/hoc" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/grammar" element={<Grammar />} />
            <Route path="/hsk/:level" element={<HSKLevel />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/vocabulary/:level" element={<VocabularyLevel />} />
            <Route path="/mock-exams" element={<MockExams />} />
            <Route path="/mock-exams/:level" element={<MockExamsLevel />} />
            <Route path="/mock-exam/:examId" element={<MockExamPractice />} />
            <Route path="/saved-words" element={<SavedWords />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/conversations" element={<Conversations />} />
            <Route path="/conversations/:level" element={<ConversationLevel />} />
            <Route path="/conversations/:level/:id" element={<ConversationPractice />} />
            <Route path="/news" element={<News />} />
            
            <Route path="/dictation" element={<Dictation />} />
            <Route path="/explore-china" element={<ExploreChina />} />
            <Route path="/pinyin" element={<PinyinChart />} />
            <Route path="/design" element={<StyleGuide />} />

            <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />

            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

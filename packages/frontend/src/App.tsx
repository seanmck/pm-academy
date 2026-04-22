import React, { useState, useEffect, useCallback, useRef } from "react";
import { useAuth } from "./auth/AuthContext";
import {
  getProfile,
  getProgress,
  getPersonalized,
  updateProgress,
  personalizeLesson,
  getCaseStudyProgress,
} from "./services/api";
import {
  getGuestProgress,
  setGuestLessonComplete,
  setGuestQuizScore,
  getGuestCaseStudyProgress,
  setGuestCaseStudyComplete,
  clearGuestProgress,
} from "./services/guestStorage";
import { identifyUser, trackEvent, trackPageView } from "./analytics/posthog";
import type { PersonalizedContent, CaseStudyProgress, CaseStudyTierId } from "@pm-academy/shared";
import {
  CATALOG,
  findCourse,
  findLesson,
  findModule,
  findScenario,
  parseLessonId,
  quizKey,
} from "@pm-academy/shared";
import { T } from "./theme";
import Onboarding from "./components/Onboarding";
import CatalogView from "./components/CatalogView";
import Dashboard from "./components/Dashboard";
import ModuleView from "./components/ModuleView";
import LessonView from "./components/LessonView";
import QuizView from "./components/QuizView";
import CoachPanel from "./components/CoachPanel";
import ScenarioPicker from "./components/ScenarioPicker";
import SimulationView from "./components/SimulationView";
import CaseStudyDrillView from "./components/CaseStudyDrillView";
import LoginPrompt from "./components/LoginPrompt";
import SplashPage from "./components/SplashPage";

type ViewState =
  | "onboarding"
  | "catalog"
  | { course: string }
  | { course: string; module: number }
  | { course: string; lesson: string }
  | { course: string; quiz: number }
  | { course: string; caseStudy: CaseStudyTierId }
  | { course: string; simulation: string };

function viewToPath(view: ViewState): string {
  if (view === "onboarding") return "/onboarding";
  if (view === "catalog") return "/catalog";
  const c = encodeURIComponent(view.course);
  if ("lesson" in view) return `/${c}/lesson/${encodeURIComponent(view.lesson)}`;
  if ("module" in view) return `/${c}/module/${view.module}`;
  if ("quiz" in view) return `/${c}/quiz/${view.quiz}`;
  if ("caseStudy" in view) return `/${c}/case-study/${encodeURIComponent(view.caseStudy)}`;
  if ("simulation" in view) return `/${c}/simulation/${encodeURIComponent(view.simulation)}`;
  return `/${c}`;
}

function pathToView(path: string): ViewState | null {
  const trimmed = path.replace(/^#?\/?/, "");
  if (!trimmed || trimmed === "catalog") return "catalog";
  if (trimmed === "onboarding") return "onboarding";

  const parts = trimmed.split("/").map(decodeURIComponent);
  const [courseId, kind, value] = parts;
  if (!courseId || !findCourse(courseId)) return null;

  if (!kind) return { course: courseId };
  if (kind === "lesson" && value) return { course: courseId, lesson: value };
  if (kind === "module" && value && !Number.isNaN(Number(value)))
    return { course: courseId, module: Number(value) };
  if (kind === "quiz" && value && !Number.isNaN(Number(value)))
    return { course: courseId, quiz: Number(value) };
  if (kind === "case-study" && value)
    return { course: courseId, caseStudy: value as CaseStudyTierId };
  if (kind === "simulation" && value) return { course: courseId, simulation: value };
  return null;
}

function AuthBar() {
  const { isAuthenticated, user, logout, loginWithMicrosoft, loginWithGitHub } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  if (isAuthenticated && user) {
    return (
      <div
        style={{
          position: "fixed",
          top: 12,
          right: 16,
          zIndex: 1000,
          fontFamily: T.fontSerif,
          fontSize: 13,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: T.inkLight }}>{user.displayName || user.email}</span>
        <span
          onClick={logout}
          style={{ color: T.inkMuted, cursor: "pointer", fontStyle: "italic" }}
          onMouseEnter={(e) => { e.currentTarget.style.textDecoration = "underline"; }}
          onMouseLeave={(e) => { e.currentTarget.style.textDecoration = "none"; }}
        >
          sign out
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 12,
        right: 16,
        zIndex: 1000,
      }}
    >
      <span
        onClick={() => setShowMenu(!showMenu)}
        style={{
          fontFamily: T.fontSerif,
          fontStyle: "italic",
          fontSize: 13,
          color: T.accentDark,
          cursor: "pointer",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.textDecoration = "underline"; }}
        onMouseLeave={(e) => { e.currentTarget.style.textDecoration = "none"; }}
      >
        sign in
      </span>
      {showMenu && (
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 0,
            background: T.paper,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 8,
            padding: "8px 4px",
            minWidth: 200,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <div
            onClick={async () => {
              setShowMenu(false);
              trackEvent("sign_in_clicked", { provider: "microsoft", location: "authbar" });
              try { await loginWithMicrosoft(); } catch { /* handled in context */ }
            }}
            style={{
              padding: "8px 12px",
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.ink,
              cursor: "pointer",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = T.paperAlt; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 21 21">
              <rect x="1" y="1" width="9" height="9" fill="#F25022" />
              <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
              <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
              <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
            </svg>
            Microsoft
          </div>
          <div
            onClick={() => {
              setShowMenu(false);
              trackEvent("sign_in_clicked", { provider: "github", location: "authbar" });
              loginWithGitHub();
            }}
            style={{
              padding: "8px 12px",
              fontFamily: T.fontSans,
              fontSize: 13,
              color: T.ink,
              cursor: "pointer",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = T.paperAlt; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="#24292f">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </div>
        </div>
      )}
    </div>
  );
}

function AppContent() {
  const { isAuthenticated, user } = useAuth();

  const [view, _setView] = useState<ViewState>(
    () => pathToView(window.location.hash) ?? "catalog",
  );
  const [profile, setProfile] = useState<{ domain: string | null } | null>(null);
  const [progress, setProgress] = useState<
    Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>
  >({});
  const [personalizedContent, setPersonalizedContent] = useState<
    PersonalizedContent[]
  >([]);
  const personalizedContentRef = useRef<PersonalizedContent[]>([]);
  useEffect(() => {
    personalizedContentRef.current = personalizedContent;
  }, [personalizedContent]);
  const [personalizationStatus, setPersonalizationStatus] = useState<
    Record<string, "pending" | "failed">
  >({});
  const [caseStudyProgress, setCaseStudyProgress] = useState<CaseStudyProgress[]>([]);
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachContext, setCoachContext] = useState<
    { topic?: string; exercise?: string; domain?: string } | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const [loginPromptFeature, setLoginPromptFeature] = useState("");

  // Wrap setView so navigation writes the view into the URL hash, making
  // refresh and deep-links land on the same view.
  const setView = useCallback((newView: ViewState, { replace = false } = {}) => {
    _setView(newView);
    const target = `#${viewToPath(newView)}`;
    if (window.location.hash === target) return;
    if (replace) {
      window.history.replaceState(null, "", target);
    } else {
      window.history.pushState(null, "", target);
    }
  }, []);

  // Listen for browser back/forward and restore view from the hash
  useEffect(() => {
    const onPopState = () => {
      _setView(pathToView(window.location.hash) ?? "catalog");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Track page views on navigation
  useEffect(() => {
    trackPageView(viewToPath(view));
    if (typeof view === "object") {
      if ("lesson" in view) {
        trackEvent("lesson_opened", {
          lessonId: view.lesson,
          courseId: view.course,
        });
      } else if (
        !("module" in view) &&
        !("quiz" in view) &&
        !("caseStudy" in view) &&
        !("simulation" in view)
      ) {
        trackEvent("course_opened", { courseId: view.course });
      }
    }
  }, [view]);

  useEffect(() => {
    async function init() {
      if (isAuthenticated) {
        // Authenticated: load from API
        clearGuestProgress();

        try {
          const p = await getProfile();
          setProfile(p);
          if (p.domain === null || p.domain === undefined) {
            setView("onboarding", { replace: true });
          } else {
            identifyUser("profile", { domain: p.domain, provider: user?.provider });
          }
        } catch {
          setView("onboarding", { replace: true });
        }

        try {
          const prog = await getProgress();
          const map: Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }> = {};
          prog.forEach((e) => {
            map[e.lessonId] = e;
          });
          setProgress(map);
        } catch {
          // No progress yet
        }

        try {
          const pc = await getPersonalized();
          setPersonalizedContent(pc);
        } catch {
          // No personalized content yet
        }

        try {
          const csp = await getCaseStudyProgress();
          setCaseStudyProgress(csp);
        } catch {
          // No case study progress yet
        }
      } else {
        // Guest: load from localStorage
        setProfile(null);
        setProgress(getGuestProgress());
        setCaseStudyProgress(getGuestCaseStudyProgress());
        setPersonalizedContent([]);
        const hashView = pathToView(window.location.hash);
        if (
          hashView === "onboarding" ||
          (hashView && typeof hashView === "object" && "simulation" in hashView)
        ) {
          setView("catalog", { replace: true });
        }
      }

      setLoading(false);
    }
    init();
  }, [isAuthenticated, user]);

  const inFlightLessonsRef = useRef<Set<string>>(new Set());

  const ensurePersonalizedForLesson = useCallback(
    (lessonId: string) => {
      if (!profile?.domain) return;
      if (inFlightLessonsRef.current.has(lessonId)) return;
      if (personalizedContentRef.current.some((c) => c.lessonId === lessonId)) return;

      const lesson = findLesson(lessonId);
      if (!lesson) return;
      const parsed = parseLessonId(lessonId);
      if (!parsed) return;
      const course = findCourse(parsed.courseId);
      if (!course || !course.supportsTailoring) return;

      inFlightLessonsRef.current.add(lessonId);
      setPersonalizationStatus((prev) => ({ ...prev, [lessonId]: "pending" }));

      personalizeLesson(lessonId)
        .then((res) => {
          setPersonalizedContent((prev) => [
            ...prev.filter((c) => c.lessonId !== lessonId),
            { lessonId, content: res.content, exercise: res.exercise },
          ]);
          setPersonalizationStatus((prev) => {
            const next = { ...prev };
            delete next[lessonId];
            return next;
          });
        })
        .catch((err) => {
          console.error("Personalization failed for", lessonId, err);
          setPersonalizationStatus((prev) => ({ ...prev, [lessonId]: "failed" }));
        })
        .finally(() => {
          inFlightLessonsRef.current.delete(lessonId);
        });
    },
    [profile?.domain]
  );

  // Lazily personalize the lesson the user is viewing, and prefetch the
  // next lesson in the same module so it's already tailored when they
  // advance. Triggered by view changes, including the initial view
  // restored from the URL hash.
  useEffect(() => {
    if (!profile?.domain) return;
    if (typeof view !== "object" || !("lesson" in view)) return;
    ensurePersonalizedForLesson(view.lesson);
    const parsed = parseLessonId(view.lesson);
    if (!parsed) return;
    const mod = findModule(parsed.courseId, parsed.moduleId);
    if (!mod) return;
    const idx = mod.lessons.findIndex((l) => l.id === view.lesson);
    const next = mod.lessons[idx + 1];
    if (next) ensurePersonalizedForLesson(next.id);
  }, [view, profile?.domain, ensurePersonalizedForLesson]);

  const handleOnboardingComplete = useCallback((domain: string) => {
    const previousDomain = profile?.domain;
    if (previousDomain && previousDomain !== domain) {
      // Backend deletes personalized_content rows on domain change
      // (see profile.ts). Mirror that locally so the next lesson visit
      // re-fetches fresh content for the new domain.
      setPersonalizedContent([]);
      setPersonalizationStatus({});
      inFlightLessonsRef.current = new Set();
    }
    setProfile({ domain: domain || null });
    identifyUser("profile", { domain, provider: user?.provider });
    trackEvent("onboarding_completed", { domain });
    setView("catalog");
  }, [user, profile]);

  const handleMarkComplete = useCallback(async (lessonId: string) => {
    if (isAuthenticated) {
      try {
        const entry = await updateProgress(lessonId, { completed: true });
        setProgress((prev) => ({ ...prev, [lessonId]: entry }));
        trackEvent("lesson_completed", { lessonId });
      } catch (e) {
        console.error("Failed to mark complete", e);
      }
    } else {
      const entry = setGuestLessonComplete(lessonId);
      setProgress((prev) => ({ ...prev, [lessonId]: entry }));
      trackEvent("lesson_completed", { lessonId, guest: true });
    }
  }, [isAuthenticated]);

  const handleQuizComplete = useCallback(
    async (
      courseId: string,
      moduleId: number,
      result: { quizScore: number; quizTotal: number },
    ) => {
      const key = quizKey(courseId, moduleId);
      if (isAuthenticated) {
        try {
          const entry = await updateProgress(key, result);
          setProgress((prev) => ({ ...prev, [key]: entry }));
          trackEvent("quiz_completed", {
            courseId,
            moduleId,
            score: result.quizScore,
            total: result.quizTotal,
          });
        } catch (e) {
          console.error("Failed to save quiz", e);
        }
      } else {
        const entry = setGuestQuizScore(key, result.quizScore, result.quizTotal);
        setProgress((prev) => ({ ...prev, [key]: entry }));
        trackEvent("quiz_completed", {
          courseId,
          moduleId,
          score: result.quizScore,
          total: result.quizTotal,
          guest: true,
        });
      }
    },
    [isAuthenticated],
  );

  const requireAuth = useCallback((feature: string): boolean => {
    if (isAuthenticated) return false;
    trackEvent("login_prompt_shown", { feature });
    setLoginPromptFeature(feature);
    setLoginPromptOpen(true);
    return true;
  }, [isAuthenticated]);

  const handleOpenCoach = useCallback(
    (context?: { topic?: string; exercise?: string }) => {
      if (requireAuth("The AI tutor")) return;
      setCoachContext(
        context
          ? { ...context, domain: profile?.domain ?? undefined }
          : { domain: profile?.domain ?? undefined }
      );
      setCoachOpen(true);
      trackEvent("coach_opened", { topic: context?.topic });
    },
    [profile, requireAuth],
  );

  const handleChangeDomain = useCallback(() => {
    setView("onboarding");
  }, []);

  const handleNavigate = useCallback(
    (newView: ViewState) => {
      // Gate simulation behind auth
      if (typeof newView === "object" && "simulation" in newView) {
        if (requireAuth("Case study simulations")) return;
      }
      // Personalization is triggered lazily by a useEffect that watches
      // the active view (current lesson + next-lesson prefetch).
      setView(newView);
    },
    [requireAuth],
  );

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#B8A89A",
          fontFamily: "'Lora', serif",
          fontStyle: "italic",
        }}
      >
        preparing...
      </div>
    );
  }

  let content: React.ReactNode;

  if (view === "onboarding" && isAuthenticated) {
    content = <Onboarding onComplete={handleOnboardingComplete} />;
  } else if (view === "catalog" || (view === "onboarding" && !isAuthenticated)) {
    content = (
      <CatalogView
        catalog={CATALOG}
        progress={progress}
        profile={profile}
        onNavigate={handleNavigate}
      />
    );
  } else if (typeof view === "object" && "lesson" in view) {
    content = (
      <LessonView
        lessonId={view.lesson}
        isGuest={!isAuthenticated}
        progress={progress}
        personalizedContent={personalizedContent}
        personalizationStatus={personalizationStatus}
        profile={profile}
        onNavigate={handleNavigate}
        onMarkComplete={handleMarkComplete}
        onOpenCoach={handleOpenCoach}
      />
    );
  } else if (typeof view === "object" && "quiz" in view) {
    const courseId = view.course;
    const moduleId = view.quiz;
    content = (
      <QuizView
        courseId={courseId}
        moduleId={moduleId}
        progress={progress}
        onComplete={(result) => handleQuizComplete(courseId, moduleId, result)}
        onNavigate={handleNavigate}
      />
    );
  } else if (typeof view === "object" && "module" in view) {
    content = (
      <ModuleView
        courseId={view.course}
        moduleId={view.module}
        progress={progress}
        personalizedContent={personalizedContent}
        onNavigate={handleNavigate}
        onOpenCoach={handleOpenCoach}
      />
    );
  } else if (typeof view === "object" && "caseStudy" in view) {
    const course = findCourse(view.course);
    const tier = course?.caseStudyTiers?.find((t) => t.id === view.caseStudy);
    if (tier) {
      const courseId = view.course;
      content = (
        <ScenarioPicker
          tier={tier}
          caseStudyProgress={caseStudyProgress}
          onSelectScenario={(scenarioId) =>
            handleNavigate({ course: courseId, simulation: scenarioId })
          }
          onBack={() => handleNavigate({ course: courseId })}
        />
      );
    }
  } else if (typeof view === "object" && "simulation" in view) {
    const courseId = view.course;
    const scenario = findScenario(view.simulation);
    if (scenario) {
      const handleScenarioComplete = (competencies: string[]) => {
        setCaseStudyProgress((prev) => [
          ...prev.filter((p) => p.scenarioId !== scenario.id),
          {
            scenarioId: scenario.id,
            tierId: scenario.tierId,
            completed: true,
            competenciesDemonstrated: competencies,
          },
        ]);
      };
      const handleScenarioBack = () =>
        handleNavigate({ course: courseId, caseStudy: scenario.tierId });
      content =
        scenario.mode === "drill" ? (
          <CaseStudyDrillView
            scenario={scenario}
            onComplete={handleScenarioComplete}
            onBack={handleScenarioBack}
          />
        ) : (
          <SimulationView
            scenario={scenario}
            onComplete={handleScenarioComplete}
            onBack={handleScenarioBack}
          />
        );
    }
  } else if (typeof view === "object" && "course" in view) {
    const course = findCourse(view.course);
    if (course) {
      content = (
        <Dashboard
          course={course}
          profile={profile}
          progress={progress}
          caseStudyProgress={caseStudyProgress}
          onNavigate={handleNavigate}
          onChangeDomain={isAuthenticated ? handleChangeDomain : undefined}
        />
      );
    }
  }

  const inSimulation =
    typeof view === "object" && "simulation" in view;

  return (
    <>
      <AuthBar />
      <div className="app-content">{content}</div>
      <style>{`
        @media (max-width: 1792px) {
          .app-content { padding-top: 40px; }
        }
      `}</style>
      {!inSimulation && !coachOpen && (
        <div
          onClick={() => handleOpenCoach()}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            fontFamily: T.fontSerif,
            fontStyle: "italic",
            fontSize: 13,
            color: T.accentDark,
            background: T.paper,
            border: `0.5px solid ${T.paperRule}`,
            borderRadius: 20,
            padding: "8px 16px",
            cursor: "pointer",
            zIndex: 999,
            transition: "background 150ms ease",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = T.paperAlt; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = T.paper; }}
        >
          tutor
        </div>
      )}
      {!inSimulation && isAuthenticated && (
        <CoachPanel
          isOpen={coachOpen}
          onClose={() => setCoachOpen(false)}
          context={coachContext}
          profile={profile}
        />
      )}
      <LoginPrompt
        isOpen={loginPromptOpen}
        onClose={() => setLoginPromptOpen(false)}
        feature={loginPromptFeature}
      />
    </>
  );
}

export default function App() {
  const { status, hasEntered } = useAuth();

  if (status === "loading") {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#B8A89A",
          fontFamily: "'Lora', serif",
          fontStyle: "italic",
        }}
      >
        preparing...
      </div>
    );
  }

  // First-time visitors (guest, never entered) see the splash page
  if (status === "guest" && !hasEntered) {
    return <SplashPage />;
  }

  return <AppContent />;
}

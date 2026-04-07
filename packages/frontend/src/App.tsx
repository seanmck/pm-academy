import React, { useState, useEffect, useCallback } from "react";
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
import { CATALOG, findCourse, findScenario, quizKey } from "@pm-academy/shared";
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

const TM_FONT = "'Inter Tight', -apple-system, sans-serif";
const TM_INK = "#15171A";
const TM_RED = "#DC241F";

function AuthBar() {
  const { isAuthenticated, user, logout, loginWithMicrosoft, loginWithGitHub } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  if (isAuthenticated && user) {
    return (
      <div
        style={{
          position: "fixed",
          top: 16,
          right: 16,
          zIndex: 1000,
          fontFamily: TM_FONT,
          display: "flex",
          alignItems: "stretch",
          gap: 8,
        }}
      >
        {/* User pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "#FFFFFF",
            border: `4px solid ${TM_INK}`,
            padding: "8px 14px",
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: TM_INK,
            boxShadow: `4px 4px 0 0 ${TM_INK}`,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: TM_RED,
              border: `2px solid ${TM_INK}`,
            }}
          />
          {user.displayName || user.email}
        </div>
        {/* Sign out chip */}
        <button
          onClick={logout}
          style={{
            background: "#FFFFFF",
            border: `4px solid ${TM_INK}`,
            padding: "8px 14px",
            fontFamily: TM_FONT,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: TM_INK,
            cursor: "pointer",
            boxShadow: `4px 4px 0 0 ${TM_INK}`,
            transition: "background 100ms ease, color 100ms ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = TM_INK;
            e.currentTarget.style.color = "#FFFFFF";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#FFFFFF";
            e.currentTarget.style.color = TM_INK;
          }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 1000,
        fontFamily: TM_FONT,
      }}
    >
      <button
        onClick={() => setShowMenu(!showMenu)}
        style={{
          background: "#FFFFFF",
          border: `4px solid ${TM_INK}`,
          padding: "10px 16px",
          fontFamily: TM_FONT,
          fontSize: 13,
          fontWeight: 800,
          letterSpacing: 0.5,
          textTransform: "uppercase",
          color: TM_INK,
          cursor: "pointer",
          boxShadow: `5px 5px 0 0 ${TM_INK}`,
          transition: "background 100ms ease, color 100ms ease, transform 100ms ease, box-shadow 100ms ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = TM_RED;
          e.currentTarget.style.color = "#FFFFFF";
          e.currentTarget.style.transform = "translate(-2px, -2px)";
          e.currentTarget.style.boxShadow = `7px 7px 0 0 ${TM_INK}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#FFFFFF";
          e.currentTarget.style.color = TM_INK;
          e.currentTarget.style.transform = "translate(0, 0)";
          e.currentTarget.style.boxShadow = `5px 5px 0 0 ${TM_INK}`;
        }}
      >
        Sign In →
      </button>
      {showMenu && (
        <div
          style={{
            position: "absolute",
            top: 56,
            right: 0,
            background: "#FFFFFF",
            border: `4px solid ${TM_INK}`,
            minWidth: 220,
            boxShadow: `5px 5px 0 0 ${TM_INK}`,
          }}
        >
          <div
            onClick={async () => {
              setShowMenu(false);
              try { await loginWithMicrosoft(); } catch { /* handled in context */ }
            }}
            style={{
              padding: "12px 16px",
              fontFamily: TM_FONT,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 0.5,
              textTransform: "uppercase",
              color: TM_INK,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 12,
              borderBottom: `2px solid ${TM_INK}`,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#F5F1E8"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 21 21">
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
              loginWithGitHub();
            }}
            style={{
              padding: "12px 16px",
              fontFamily: TM_FONT,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 0.5,
              textTransform: "uppercase",
              color: TM_INK,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#F5F1E8"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="#24292f">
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

  const [view, setView] = useState<ViewState>("catalog");
  const [profile, setProfile] = useState<{ domain: string | null } | null>(null);
  const [personalizedCourses, setPersonalizedCourses] = useState<Set<string>>(
    new Set()
  );
  const [progress, setProgress] = useState<
    Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>
  >({});
  const [personalizedContent, setPersonalizedContent] = useState<
    PersonalizedContent[]
  >([]);
  const [caseStudyProgress, setCaseStudyProgress] = useState<CaseStudyProgress[]>([]);
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachContext, setCoachContext] = useState<
    { topic?: string; exercise?: string; domain?: string } | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [loginPromptOpen, setLoginPromptOpen] = useState(false);
  const [loginPromptFeature, setLoginPromptFeature] = useState("");

  // Track page views on navigation
  useEffect(() => {
    let path: string;
    if (view === "onboarding") path = "/onboarding";
    else if (view === "catalog") path = "/catalog";
    else if (typeof view === "object" && "lesson" in view) path = `/${view.course}/lesson/${view.lesson}`;
    else if (typeof view === "object" && "module" in view) path = `/${view.course}/module/${view.module}`;
    else if (typeof view === "object" && "quiz" in view) path = `/${view.course}/quiz/${view.quiz}`;
    else if (typeof view === "object" && "caseStudy" in view) path = `/${view.course}/case-study/${view.caseStudy}`;
    else if (typeof view === "object" && "simulation" in view) path = `/${view.course}/simulation/${view.simulation}`;
    else if (typeof view === "object" && "course" in view) path = `/${view.course}`;
    else path = "/unknown";
    trackPageView(path);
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
            setView("onboarding");
          } else {
            identifyUser("profile", { domain: p.domain, provider: user?.provider });
            setView("catalog");
          }
        } catch {
          setView("onboarding");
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
        setView("catalog");
      }

      setLoading(false);
    }
    init();
  }, [isAuthenticated, user]);

  const personalizeCourseLessons = useCallback(
    (courseId: string) => {
      if (personalizedCourses.has(courseId)) return;
      const course = findCourse(courseId);
      if (!course) return;
      setPersonalizedCourses((prev) => new Set(prev).add(courseId));
      course.modules.forEach((mod) => {
        mod.lessons.forEach((lesson) => {
          personalizeLesson(lesson.id)
            .then((res) => {
              setPersonalizedContent((prev) => [
                ...prev.filter((c) => c.lessonId !== lesson.id),
                { lessonId: lesson.id, content: res.content, exercise: res.exercise },
              ]);
            })
            .catch(() => {});
        });
      });
    },
    [personalizedCourses]
  );

  const handleOnboardingComplete = useCallback((domain: string) => {
    setProfile({ domain: domain || null });
    identifyUser("profile", { domain, provider: user?.provider });
    trackEvent("onboarding_completed", { domain });
    setView("catalog");
  }, [user]);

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
      // Trigger lazy personalization when entering a course for the first time
      if (
        profile?.domain &&
        typeof newView === "object" &&
        "course" in newView
      ) {
        personalizeCourseLessons(newView.course);
      }
      setView(newView);
    },
    [requireAuth, profile, personalizeCourseLessons],
  );

  const personalizingCount = personalizedContent.length;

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
        onNavigate={handleNavigate}
      />
    );
  } else if (typeof view === "object" && "lesson" in view) {
    content = (
      <LessonView
        lessonId={view.lesson}
        progress={progress}
        personalizedContent={personalizedContent}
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
      content = (
        <SimulationView
          scenario={scenario}
          onComplete={(competencies) => {
            setCaseStudyProgress((prev) => [
              ...prev.filter((p) => p.scenarioId !== scenario.id),
              {
                scenarioId: scenario.id,
                tierId: scenario.tierId,
                completed: true,
                competenciesDemonstrated: competencies,
              },
            ]);
          }}
          onBack={() => handleNavigate({ course: courseId, caseStudy: scenario.tierId })}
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
          personalizedContent={personalizedContent}
          personalizingCount={personalizingCount}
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
      {content}
      {!inSimulation && !coachOpen && (
        <button
          onClick={() => handleOpenCoach()}
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            fontFamily: "'Inter Tight', -apple-system, sans-serif",
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: "#15171A",
            background: "#FFFFFF",
            border: "4px solid #15171A",
            borderRadius: 0,
            padding: "12px 18px",
            cursor: "pointer",
            zIndex: 999,
            boxShadow: "5px 5px 0 0 #15171A",
            transition: "transform 100ms ease, box-shadow 100ms ease, background 100ms ease, color 100ms ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#DC241F";
            e.currentTarget.style.color = "#FFFFFF";
            e.currentTarget.style.transform = "translate(-2px, -2px)";
            e.currentTarget.style.boxShadow = "7px 7px 0 0 #15171A";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#FFFFFF";
            e.currentTarget.style.color = "#15171A";
            e.currentTarget.style.transform = "translate(0, 0)";
            e.currentTarget.style.boxShadow = "5px 5px 0 0 #15171A";
          }}
        >
          Ask a Tutor →
        </button>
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

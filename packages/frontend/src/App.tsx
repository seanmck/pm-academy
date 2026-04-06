import React, { useState, useEffect, useCallback } from "react";
import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
  useMsal,
} from "@azure/msal-react";
import { loginRequest } from "./auth/msalConfig";
import { authDisabled } from "./auth/AuthProvider";
import {
  getProfile,
  getProgress,
  getPersonalized,
  updateProgress,
  personalizeLesson,
  getCaseStudyProgress,
} from "./services/api";
import { identifyUser, trackEvent, trackPageView } from "./analytics/posthog";
import type { PersonalizedContent, ProgressEntry, CaseStudyProgress, CaseStudyTierId } from "@pm-academy/shared";
import { COURSE_DATA, CASE_STUDY_TIERS } from "@pm-academy/shared";
import { T, MODULE_COLORS } from "./theme";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import ModuleView from "./components/ModuleView";
import LessonView from "./components/LessonView";
import QuizView from "./components/QuizView";
import CoachPanel from "./components/CoachPanel";
import ScenarioPicker from "./components/ScenarioPicker";
import SimulationView from "./components/SimulationView";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number }
  | { caseStudy: CaseStudyTierId }
  | { simulation: string };

function LoginPage() {
  const { instance } = useMsal();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top zone — Welcome + Sign-in */}
      <div
        style={{
          background: "#FFFEF9",
          textAlign: "center",
          padding: "64px 24px 56px",
          borderBottom: "1.5px solid #EBD5D0",
        }}
      >
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            letterSpacing: 2,
            color: "#B8A89A",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Azure Cloud Native PM Academy
        </div>
        <h1
          style={{
            fontFamily: "'Lora', serif",
            fontSize: 28,
            fontWeight: 500,
            color: "#3D3530",
            lineHeight: 1.3,
            marginBottom: 12,
          }}
        >
          Product Management
          <br />
          Foundations
        </h1>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontStyle: "italic",
            fontSize: 14,
            color: "#B8A89A",
            marginBottom: 36,
          }}
        >
          A self-paced syllabus in five modules, tailored to your role
        </p>
        <button
          onClick={() => instance.loginRedirect(loginRequest)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: 15,
            fontWeight: 600,
            color: "#5E5E5E",
            background: "#FFFFFF",
            border: "1px solid #8C8C8C",
            borderRadius: 0,
            padding: "0 12px",
            height: 41,
            cursor: "pointer",
            letterSpacing: 0,
          }}
        >
          {/* Microsoft 4-color logo */}
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" style={{ marginRight: 12 }}>
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
          </svg>
          Sign in with Microsoft
        </button>
      </div>

      {/* Bottom zone — Syllabus preview */}
      <div
        style={{
          background: "#F9F5EC",
          flex: 1,
          position: "relative",
          padding: "32px 24px 40px",
        }}
      >
        {/* Margin line — hidden on narrow screens via max-width container */}
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            position: "relative",
            paddingLeft: 80,
          }}
        >
          <div
            className="margin-line"
            style={{
              position: "absolute",
              left: 52,
              top: 0,
              bottom: 0,
              width: 1.5,
              background: "#EBD5D0",
              opacity: 0.6,
            }}
          />
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 10,
              letterSpacing: 1.5,
              color: "#B8A89A",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Syllabus overview
          </div>

          {COURSE_DATA.map((mod, i) => (
            <div key={mod.id}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  position: "relative",
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: -44,
                    fontFamily: "'Lora', serif",
                    fontSize: 18,
                    fontWeight: 500,
                    textAlign: "right",
                    width: 28,
                    color: MODULE_COLORS[i],
                    opacity: 0.45,
                  }}
                >
                  {mod.id}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: "#3D3530",
                      marginBottom: 2,
                    }}
                  >
                    {mod.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontStyle: "italic",
                      fontSize: 12,
                      color: "#B8A89A",
                    }}
                  >
                    {mod.description}
                  </div>
                </div>
              </div>
              {i < COURSE_DATA.length - 1 && (
                <div
                  style={{
                    height: 0.5,
                    background: "#F0EBE3",
                    marginBottom: 16,
                  }}
                />
              )}
            </div>
          ))}

          <div style={{ marginTop: 28 }}>
            <div
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                fontSize: 12,
                color: "#B8A89A",
                marginBottom: 4,
              }}
            >
              Exercises and examples tailored to your role
            </div>
            <div
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                fontSize: 12,
                color: "#B8A89A",
                marginBottom: 16,
              }}
            >
              AI tutor available throughout
            </div>
            <div
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                fontSize: 12,
                color: "#B8A89A",
              }}
            >
              15 sections · 5 module exams
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .margin-line { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function MainApp() {
  const [view, setView] = useState<ViewState>("dashboard");
  const [profile, setProfile] = useState<{ domain: string | null } | null>(null);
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

  // Track page views on navigation
  useEffect(() => {
    let path: string;
    if (view === "onboarding") path = "/onboarding";
    else if (view === "dashboard") path = "/dashboard";
    else if (typeof view === "object" && "module" in view) path = `/module/${view.module}`;
    else if (typeof view === "object" && "lesson" in view) path = `/lesson/${view.lesson}`;
    else if (typeof view === "object" && "quiz" in view) path = `/quiz/${view.quiz}`;
    else if (typeof view === "object" && "caseStudy" in view) path = `/case-study/${view.caseStudy}`;
    else if (typeof view === "object" && "simulation" in view) path = `/simulation/${view.simulation}`;
    else path = "/unknown";
    trackPageView(path);
  }, [view]);

  useEffect(() => {
    async function init() {
      try {
        const p = await getProfile();
        setProfile(p);
        if (p.domain === null || p.domain === undefined) {
          setView("onboarding");
        } else {
          identifyUser("profile", { domain: p.domain });
          setView("dashboard");
        }
      } catch {
        // Profile doesn't exist yet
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

      setLoading(false);
    }
    init();
  }, []);

  const handleOnboardingComplete = useCallback((domain: string) => {
    setProfile({ domain: domain || null });
    identifyUser("profile", { domain });
    trackEvent("onboarding_completed", { domain });
    // Trigger personalization in background if domain is set
    if (domain) {
      COURSE_DATA.forEach((mod) => {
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
    }
    setView("dashboard");
  }, []);

  const handleMarkComplete = useCallback(async (lessonId: string) => {
    try {
      const entry = await updateProgress(lessonId, { completed: true });
      setProgress((prev) => ({ ...prev, [lessonId]: entry }));
      trackEvent("lesson_completed", { lessonId });
    } catch (e) {
      console.error("Failed to mark complete", e);
    }
  }, []);

  const handleQuizComplete = useCallback(
    async (moduleId: number, result: { quizScore: number; quizTotal: number }) => {
      const quizKey = `quiz-${moduleId}`;
      try {
        const entry = await updateProgress(quizKey, result);
        setProgress((prev) => ({ ...prev, [quizKey]: entry }));
        trackEvent("quiz_completed", { moduleId, score: result.quizScore, total: result.quizTotal });
      } catch (e) {
        console.error("Failed to save quiz", e);
      }
    },
    []
  );

  const handleOpenCoach = useCallback(
    (context?: { topic?: string; exercise?: string }) => {
      setCoachContext(
        context
          ? { ...context, domain: profile?.domain ?? undefined }
          : { domain: profile?.domain ?? undefined }
      );
      setCoachOpen(true);
      trackEvent("coach_opened", { topic: context?.topic });
    },
    [profile]
  );

  const handleChangeDomain = useCallback(() => {
    setView("onboarding");
  }, []);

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

  if (view === "onboarding") {
    content = <Onboarding onComplete={handleOnboardingComplete} />;
  } else if (view === "dashboard") {
    content = (
      <Dashboard
        profile={profile}
        progress={progress}
        personalizedContent={personalizedContent}
        personalizingCount={personalizingCount}
        caseStudyProgress={caseStudyProgress}
        onNavigate={setView}
        onChangeDomain={handleChangeDomain}
      />
    );
  } else if (typeof view === "object" && "module" in view) {
    content = (
      <ModuleView
        moduleId={view.module}
        progress={progress}
        personalizedContent={personalizedContent}
        onNavigate={setView}
        onOpenCoach={handleOpenCoach}
      />
    );
  } else if (typeof view === "object" && "lesson" in view) {
    content = (
      <LessonView
        lessonId={view.lesson}
        progress={progress}
        personalizedContent={personalizedContent}
        onNavigate={setView}
        onMarkComplete={handleMarkComplete}
        onOpenCoach={handleOpenCoach}
      />
    );
  } else if (typeof view === "object" && "quiz" in view) {
    content = (
      <QuizView
        moduleId={view.quiz}
        progress={progress}
        onComplete={(result) => handleQuizComplete(view.quiz, result)}
        onNavigate={setView}
      />
    );
  } else if (typeof view === "object" && "caseStudy" in view) {
    const tier = CASE_STUDY_TIERS.find((t) => t.id === view.caseStudy);
    if (tier) {
      content = (
        <ScenarioPicker
          tier={tier}
          caseStudyProgress={caseStudyProgress}
          onSelectScenario={(scenarioId) =>
            setView({ simulation: scenarioId })
          }
          onBack={() => setView("dashboard")}
        />
      );
    }
  } else if (typeof view === "object" && "simulation" in view) {
    let scenario = null;
    for (const tier of CASE_STUDY_TIERS) {
      scenario = tier.scenarios.find((s) => s.id === view.simulation) ?? null;
      if (scenario) break;
    }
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
          onBack={() => setView({ caseStudy: scenario.tierId })}
        />
      );
    }
  }

  const inSimulation =
    typeof view === "object" && "simulation" in view;

  return (
    <>
      {content}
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
      {!inSimulation && (
        <CoachPanel
          isOpen={coachOpen}
          onClose={() => setCoachOpen(false)}
          context={coachContext}
          profile={profile}
        />
      )}
    </>
  );
}

export default function App() {
  if (authDisabled) {
    return <MainApp />;
  }
  return (
    <>
      <UnauthenticatedTemplate>
        <LoginPage />
      </UnauthenticatedTemplate>
      <AuthenticatedTemplate>
        <MainApp />
      </AuthenticatedTemplate>
    </>
  );
}

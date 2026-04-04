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
} from "./services/api";
import type { PersonalizedContent, ProgressEntry } from "@pm-academy/shared";
import { COURSE_DATA } from "@pm-academy/shared";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import ModuleView from "./components/ModuleView";
import LessonView from "./components/LessonView";
import QuizView from "./components/QuizView";
import CoachPanel from "./components/CoachPanel";

type ViewState =
  | "onboarding"
  | "dashboard"
  | { module: number }
  | { lesson: string }
  | { quiz: number };

function LoginPage() {
  const { instance } = useMsal();

  return (
    <div
      style={{
        background: "#0f0f1a",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            color: "#E07A5F",
            letterSpacing: 4,
            fontSize: 22,
            marginBottom: 16,
          }}
        >
          ◈ PM ACADEMY
        </div>
        <p style={{ color: "#888", fontSize: 16, marginBottom: 40 }}>
          Product management training, personalized to your domain.
        </p>
        <button
          onClick={() => instance.loginRedirect(loginRequest)}
          style={{
            background: "#E07A5F",
            color: "white",
            border: "none",
            borderRadius: 8,
            padding: "14px 32px",
            fontWeight: 600,
            fontSize: 16,
            cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Sign in with Microsoft
        </button>
      </div>
    </div>
  );
}

function MainApp() {
  const [view, setView] = useState<ViewState>("dashboard");
  const [profile, setProfile] = useState<{ domain: string } | null>(null);
  const [progress, setProgress] = useState<
    Record<string, { completed: boolean; quizScore?: number; quizTotal?: number }>
  >({});
  const [personalizedContent, setPersonalizedContent] = useState<
    PersonalizedContent[]
  >([]);
  const [coachOpen, setCoachOpen] = useState(false);
  const [coachContext, setCoachContext] = useState<
    { topic?: string; exercise?: string; domain?: string } | undefined
  >();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try {
        const p = await getProfile();
        setProfile(p);
        if (!p.domain && p.domain !== "") {
          setView("onboarding");
        } else {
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

      setLoading(false);
    }
    init();
  }, []);

  const handleOnboardingComplete = useCallback(async () => {
    try {
      const p = await getProfile();
      setProfile(p);
      // Trigger personalization in background if domain is set
      if (p.domain) {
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
    } catch {
      // ignore
    }
    setView("dashboard");
  }, []);

  const handleMarkComplete = useCallback(async (lessonId: string) => {
    try {
      const entry = await updateProgress(lessonId, { completed: true });
      setProgress((prev) => ({ ...prev, [lessonId]: entry }));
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
          ? { ...context, domain: profile?.domain }
          : { domain: profile?.domain }
      );
      setCoachOpen(true);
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
          color: "#888",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        Loading...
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
  }

  return (
    <>
      {content}
      <CoachPanel
        isOpen={coachOpen}
        onClose={() => setCoachOpen(false)}
        context={coachContext}
        profile={profile}
      />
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

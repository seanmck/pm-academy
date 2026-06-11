import type {
  ProgressEntry,
  PersonalizedContent,
  PersonalizeResponse,
  CoachMessage,
  CaseStudyProgress,
  CaseStudyArtifact,
  CaseStudyDrillState,
  DrillDebriefResponse,
  SimulationMessage,
  SimulationResponse,
} from "@pm-academy/shared";

const TOKEN_KEY = "pm-academy-token";

function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) || "";
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers ?? {}),
    },
  });
  if (res.status === 401) {
    // Token expired or invalid — clear and reload to guest state
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem("pm-academy-user");
    window.location.reload();
    throw new Error("Session expired");
  }
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export function getProfile(): Promise<{ domain: string | null }> {
  return apiFetch("/profile");
}

export function updateProfile(domain: string): Promise<{ domain: string }> {
  return apiFetch("/profile", {
    method: "PUT",
    body: JSON.stringify({ domain }),
  });
}

export function getProgress(): Promise<ProgressEntry[]> {
  return apiFetch("/progress");
}

export function updateProgress(
  lessonId: string,
  data: { completed?: boolean; quizScore?: number; quizTotal?: number }
): Promise<ProgressEntry> {
  return apiFetch(`/progress/${lessonId}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function getPersonalized(): Promise<PersonalizedContent[]> {
  return apiFetch("/personalized");
}

export function personalizeLesson(
  lessonId: string
): Promise<PersonalizeResponse> {
  return apiFetch("/personalized", {
    method: "POST",
    body: JSON.stringify({ lessonId }),
  });
}

export function sendCoachMessage(
  messages: CoachMessage[],
  topic?: string,
  exercise?: string
): Promise<{ content: string }> {
  return apiFetch("/coach", {
    method: "POST",
    body: JSON.stringify({ messages, topic, exercise }),
  });
}

export function getCaseStudyProgress(): Promise<CaseStudyProgress[]> {
  return apiFetch("/case-studies/progress");
}

export function saveCaseStudyProgress(
  scenarioId: string,
  tierId: string,
  competencies: string[]
): Promise<CaseStudyProgress> {
  return apiFetch(`/case-studies/progress/${scenarioId}`, {
    method: "PUT",
    body: JSON.stringify({ tierId, competencies }),
  });
}

export function sendSimulationMessage(
  scenarioId: string,
  messages: SimulationMessage[]
): Promise<SimulationResponse> {
  return apiFetch("/case-studies/simulate", {
    method: "POST",
    body: JSON.stringify({ scenarioId, messages }),
  });
}

export async function loadDrillState(
  scenarioId: string,
): Promise<CaseStudyDrillState | null> {
  const token = getToken();
  const res = await fetch(
    `/api/case-studies/drill-state/${encodeURIComponent(scenarioId)}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function saveDrillState(
  scenarioId: string,
  data: {
    currentSceneId: string;
    artifacts: Record<string, CaseStudyArtifact>;
    completed: boolean;
  },
): Promise<{ ok: boolean }> {
  return apiFetch(
    `/case-studies/drill-state/${encodeURIComponent(scenarioId)}`,
    {
      method: "PUT",
      body: JSON.stringify(data),
    },
  );
}

export function requestDrillDebrief(
  scenarioId: string,
  artifacts: Record<string, CaseStudyArtifact>,
): Promise<DrillDebriefResponse> {
  return apiFetch("/case-studies/drill-debrief", {
    method: "POST",
    body: JSON.stringify({ scenarioId, artifacts }),
  });
}

export async function getPersonalizedNarration(
  scenarioId: string,
): Promise<Record<string, string> | null> {
  const token = getToken();
  const res = await fetch(
    `/api/case-studies/personalized-narration/${encodeURIComponent(scenarioId)}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (res.status === 404) return null;
  if (!res.ok) return null;
  const data = await res.json();
  return data.narrations;
}

export function personalizeNarration(
  scenarioId: string,
): Promise<{ narrations: Record<string, string> }> {
  return apiFetch("/case-studies/personalize-narration", {
    method: "POST",
    body: JSON.stringify({ scenarioId }),
  });
}

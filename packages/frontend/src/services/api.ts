import { msalInstance, authDisabled } from "../auth/AuthProvider";
import type {
  ProgressEntry,
  PersonalizedContent,
  PersonalizeResponse,
  CoachMessage,
  CaseStudyProgress,
  SimulationMessage,
  SimulationResponse,
} from "@pm-academy/shared";

async function getToken(): Promise<string> {
  if (authDisabled) {
    return "";
  }
  const accounts = msalInstance.getAllAccounts();
  if (accounts.length === 0) {
    await msalInstance.acquireTokenRedirect({ scopes: ["openid"] });
    return "";
  }
  try {
    const response = await msalInstance.acquireTokenSilent({
      scopes: ["openid"],
      account: accounts[0],
    });
    return response.accessToken;
  } catch {
    await msalInstance.acquireTokenRedirect({ scopes: ["openid"] });
    return "";
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getToken();
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(options.headers ?? {}),
    },
  });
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

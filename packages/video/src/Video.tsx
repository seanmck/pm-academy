import React from "react";
import { Composition, Series, Audio, staticFile, interpolate } from "remotion";
import { FPS, TOTAL_DURATION, SCENE_DURATIONS } from "./theme";
import { TitleCard } from "./scenes/TitleCard";
import { SplashPage } from "./scenes/SplashPage";
import { Onboarding } from "./scenes/Onboarding";
import { Dashboard } from "./scenes/Dashboard";
import { LessonDeepDive } from "./scenes/LessonDeepDive";
import { CaseStudy } from "./scenes/CaseStudy";
import { Resources } from "./scenes/Resources";
import { AiCoach } from "./scenes/AiCoach";
import { Closing } from "./scenes/Closing";

const Video: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile("music.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [0, 60, TOTAL_DURATION - 120, TOTAL_DURATION],
            [0, 0.6, 0.6, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        }
      />
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.titleCard}>
          <TitleCard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.splashPage}>
          <SplashPage />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.onboarding}>
          <Onboarding />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.dashboard}>
          <Dashboard />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.lessonDeepDive}>
          <LessonDeepDive />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.caseStudy}>
          <CaseStudy />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.resources}>
          <Resources />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.aiCoach}>
          <AiCoach />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <Closing />
        </Series.Sequence>
      </Series>
    </>
  );
};

export const RemotionVideo: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={Video}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};

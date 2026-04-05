import React from "react";
import { Composition, Audio, staticFile, interpolate } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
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
      <TransitionSeries>
        {/* Title Card */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.titleCard}>
          <TitleCard />
        </TransitionSeries.Sequence>

        {/* Cross-dissolve into Splash */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.splashPage}>
          <SplashPage />
        </TransitionSeries.Sequence>

        {/* Clean cut into Onboarding (no transition) */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.onboarding}>
          <Onboarding />
        </TransitionSeries.Sequence>

        {/* Wipe into Dashboard (zooming into the app) */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.dashboard}>
          <Dashboard />
        </TransitionSeries.Sequence>

        {/* Clean cut into Lesson */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.lessonDeepDive}>
          <LessonDeepDive />
        </TransitionSeries.Sequence>

        {/* Wipe into Case Study — signals something different */}
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.caseStudy}>
          <CaseStudy />
        </TransitionSeries.Sequence>

        {/* Clean cut into Resources */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.resources}>
          <Resources />
        </TransitionSeries.Sequence>

        {/* Slide from right into AI Coach */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 20, stiffness: 100 } })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.aiCoach}>
          <AiCoach />
        </TransitionSeries.Sequence>

        {/* Cross-dissolve into Closing — bookends the opening */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 45 })}
        />
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.closing}>
          <Closing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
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

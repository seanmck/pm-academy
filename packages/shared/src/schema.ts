import { z } from "zod";

/**
 * Runtime schema for the course catalog. Mirrors the TypeScript interfaces in
 * types.ts. The TS interfaces remain the source of truth for editor types; this
 * schema is the source of truth for runtime validation (snapshot tests, MDX
 * loader, content CI lint).
 *
 * If you change a type in types.ts, change it here too. The catalog invariant
 * tests will catch most drift, but the two definitions are intentionally kept
 * in sync by hand for now.
 */

const hexColor = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "color must be a #RRGGBB hex string");

const nonEmpty = (label: string) =>
  z.string().min(1, `${label} must not be empty`);

export const realWorldExampleSchema = z.object({
  company: nonEmpty("company"),
  title: nonEmpty("title"),
  story: nonEmpty("story"),
  takeaway: nonEmpty("takeaway"),
});

export const lessonSchema = z.object({
  id: nonEmpty("lesson.id"),
  moduleId: z.number().int().positive(),
  title: nonEmpty("lesson.title"),
  summary: nonEmpty("lesson.summary"),
  content: nonEmpty("lesson.content"),
  exercise: nonEmpty("lesson.exercise").optional(),
  realWorldExamples: z.array(realWorldExampleSchema).optional(),
});

export const quizQuestionSchema = z
  .object({
    question: nonEmpty("quiz.question"),
    choices: z.array(nonEmpty("quiz.choice")).min(2),
    correctIndex: z.number().int().nonnegative(),
  })
  .refine((q) => q.correctIndex < q.choices.length, {
    message: "correctIndex must point to a valid choice",
    path: ["correctIndex"],
  });

export const quizSchema = z.object({
  moduleId: z.number().int().positive(),
  questions: z.array(quizQuestionSchema).min(1),
});

export const resourceSchema = z.object({
  type: z.enum(["book", "article"]),
  title: nonEmpty("resource.title"),
  author: nonEmpty("resource.author"),
  description: nonEmpty("resource.description"),
  url: z.string().url(),
});

export const moduleSchema = z.object({
  id: z.number().int().positive(),
  title: nonEmpty("module.title"),
  description: nonEmpty("module.description"),
  color: hexColor,
  lessons: z.array(lessonSchema).min(1),
  quiz: quizSchema.optional(),
  resources: z.array(resourceSchema),
});

export const caseStudyStakeholderSchema = z.object({
  name: nonEmpty("stakeholder.name"),
  role: nonEmpty("stakeholder.role"),
});

export const caseStudyTierIdSchema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "tierId must be kebab-case");

export const caseStudyScenarioModeSchema = z.enum(["simulation", "drill"]);

const gateBaseFields = {
  id: nonEmpty("gate.id"),
  prompt: nonEmpty("gate.prompt"),
  referencesGateId: z.string().optional(),
  optionalIfChosen: z
    .object({
      gateId: nonEmpty("optionalIfChosen.gateId"),
      optionIds: z.array(nonEmpty("optionalIfChosen.optionId")).min(1),
    })
    .optional(),
};

const referenceClassGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("reference-class"),
  referenceClassHint: nonEmpty("gate.referenceClassHint"),
});

const structuredDisagreementGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("structured-disagreement"),
  options: z
    .array(
      z.object({
        id: nonEmpty("option.id"),
        label: nonEmpty("option.label"),
        requiresJustification: z.boolean(),
      }),
    )
    .min(2),
});

const confidenceGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("confidence"),
  min: z.number().int().min(0).max(100),
  max: z.number().int().min(0).max(100),
});

const premortemGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("premortem"),
  framing: nonEmpty("gate.framing"),
  reasonCount: z.number().int().positive(),
});

const killCriteriaGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("kill-criteria"),
  minCriteria: z.number().int().positive(),
  criteriaHint: nonEmpty("gate.criteriaHint"),
});

const decisionMemoGateSchema = z.object({
  ...gateBaseFields,
  kind: z.literal("decision-memo"),
  options: z
    .array(
      z.object({
        id: nonEmpty("option.id"),
        label: nonEmpty("option.label"),
      }),
    )
    .min(2),
});

export const caseStudyGateSchema = z.discriminatedUnion("kind", [
  referenceClassGateSchema,
  structuredDisagreementGateSchema,
  confidenceGateSchema,
  premortemGateSchema,
  killCriteriaGateSchema,
  decisionMemoGateSchema,
]);

export const caseStudySceneSchema = z.object({
  id: nonEmpty("scene.id"),
  title: nonEmpty("scene.title"),
  narration: nonEmpty("scene.narration"),
  biasesTargeted: z.array(nonEmpty("bias")).min(1),
  stakeholderContext: z.string().optional(),
  gates: z.array(caseStudyGateSchema).min(1),
});

export const caseStudyScenarioSchema = z
  .object({
    id: nonEmpty("scenario.id"),
    tierId: caseStudyTierIdSchema,
    title: nonEmpty("scenario.title"),
    premise: nonEmpty("scenario.premise"),
    briefing: nonEmpty("scenario.briefing"),
    competencies: z.array(nonEmpty("competency")).min(1),
    keyTensions: nonEmpty("scenario.keyTensions"),
    stakeholders: z.array(caseStudyStakeholderSchema).min(1),
    estimatedMinutes: z.number().int().positive(),
    mode: caseStudyScenarioModeSchema.optional(),
    scenes: z.array(caseStudySceneSchema).optional(),
  })
  .refine(
    (s) => s.mode !== "drill" || (s.scenes && s.scenes.length > 0),
    {
      message: "drill-mode scenarios must define at least one scene",
      path: ["scenes"],
    },
  )
  .refine(
    (s) => s.mode === "drill" || !s.scenes || s.scenes.length === 0,
    {
      message: "scenes may only be provided when mode === 'drill'",
      path: ["scenes"],
    },
  );

export const caseStudyTierSchema = z.object({
  id: caseStudyTierIdSchema,
  title: nonEmpty("tier.title"),
  description: nonEmpty("tier.description"),
  prerequisiteModules: z.array(z.number().int().positive()),
  scenarios: z.array(caseStudyScenarioSchema),
});

export const courseSchema = z.object({
  id: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "course.id must be kebab-case"),
  title: nonEmpty("course.title"),
  description: nonEmpty("course.description"),
  color: hexColor,
  category: nonEmpty("course.category"),
  order: z.number().int().positive(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  estimatedMinutes: z.number().int().positive().optional(),
  tags: z.array(nonEmpty("tag")).optional(),
  supportsTailoring: z.boolean().optional(),
  modules: z.array(moduleSchema).min(1),
  caseStudyTiers: z.array(caseStudyTierSchema).optional(),
});

export const catalogSchema = z.array(courseSchema);

// =========================================================================
// SIMULATED SAMPLE RECORDS — FOR PROTOTYPE DEMONSTRATION ONLY
// All records below (grades, activities, wellbeing modules, school progress)
// are invented sample data stored separately from UI screen layouts.
// =========================================================================

export const SIMULATED_RECORDS = {
  metadata: {
    appName: "Khel Kadam",
    isSimulated: true,
    disclaimer: "PROTOTYPE SHELL — SIMULATED SAMPLE DATA ONLY — Not real school or student records.",
    lastUpdated: "2026-12-14",
  },

  // 1. GRADE BAND RECORDS
  gradeBands: [
    {
      id: "1-3",
      isSimulated: true,
      label: "Grades 1–3 (Foundational)",
      ageRange: "6–8 yrs",
      focus: "Basic motor skills, rhythm & zero-elimination play",
    },
    {
      id: "4-6",
      isSimulated: true,
      label: "Grades 4–6 (Preparatory)",
      ageRange: "9–11 yrs",
      focus: "Zoned traditional games & cooperative rules",
    },
    {
      id: "7-10",
      isSimulated: true,
      label: "Grades 7–10 (Secondary)",
      ageRange: "12–15 yrs",
      focus: "Peer leadership, asymmetric handicaps & endurance",
    },
  ],

  // 2. ACTIVITY RECORDS
  activities: [
    {
      id: "act-101",
      isSimulated: true,
      gradeBand: "1-3",
      title: "Classroom Number-Grid Hop (Simulated)",
      environment: "Indoor Classroom / Veranda",
      equipment: "Chalk only (Zero sports gear)",
      setupTimeMins: 1,
      inclusionRule:
        "Every student jumps on their own drawn grid simultaneously—no elimination or waiting in lines.",
      dsertAlignment: "KSEEB Primary Rhythmic & Movement Unit",
      simulatedStats: { totalStudents: 40, activeStudents: 38, avgActiveMins: 28 },
    },
    {
      id: "act-102",
      isSimulated: true,
      gradeBand: "4-6",
      title: "4-Zone Traditional Lagori (Simulated)",
      environment: "Uneven Dirt Courtyard",
      equipment: "Flat stones + 1 soft cloth ball per zone",
      setupTimeMins: 2,
      inclusionRule:
        "Courtyard split into 4 zones of 10 kids; older/faster students hop on one leg when retrieving stones.",
      dsertAlignment: "DSERT Traditional Group Games Module",
      simulatedStats: { totalStudents: 42, activeStudents: 39, avgActiveMins: 31 },
    },
    {
      id: "act-103",
      isSimulated: true,
      gradeBand: "7-10",
      title: "Asymmetric Chain-Tag / Kho-Kho (Simulated)",
      environment: "Dirt Courtyard",
      equipment: "None",
      setupTimeMins: 0,
      inclusionRule:
        "Chasers hold hands in pairs, slowing down dominant athletes so quieter students get equal turns.",
      dsertAlignment: "DSERT Athletics & Team Coordination",
      simulatedStats: { totalStudents: 45, activeStudents: 41, avgActiveMins: 33 },
    },
  ],

  // 3. WELLBEING MODULE RECORDS
  wellbeingModules: [
    {
      id: "wb-201",
      isSimulated: true,
      gradeBand: "1-3",
      title: "Taking Turns & Feeling Included (Simulated Voice Module)",
      selSkill: "Self-Awareness & Belonging",
      isAnonymous: true,
      simulatedPrompt:
        "Listen to today's 15-second story: 'Everyone gets a turn on the chalk grid.' Tap how you felt during play.",
      simulatedVoiceClips: [
        {
          clipId: "voice-01",
          label: "Anonymous Student Reflection #1 (Simulated)",
          durationSec: 9,
          transcript: "Nobody got out today, so I played the whole period.",
        },
        {
          clipId: "voice-02",
          label: "Anonymous Student Reflection #2 (Simulated)",
          durationSec: 7,
          transcript: "My partner helped me count my squares.",
        },
      ],
    },
    {
      id: "wb-202",
      isSimulated: true,
      gradeBand: "4-6",
      title: "Fair Play Without Fighting (Simulated Voice Module)",
      selSkill: "Relationship Skills & Cooperation",
      isAnonymous: true,
      simulatedPrompt:
        "Did everyone in your zone get a chance to throw or stack stones today?",
      simulatedVoiceClips: [
        {
          clipId: "voice-03",
          label: "Anonymous Student Reflection #3 (Simulated)",
          durationSec: 11,
          transcript:
            "Because we split into 4 small zones, the older boys did not take over our game.",
        },
      ],
    },
    {
      id: "wb-203",
      isSimulated: true,
      gradeBand: "7-10",
      title: "Peer Empathy & Asymmetric Rules (Simulated Voice Module)",
      selSkill: "Social Awareness & Leadership",
      isAnonymous: true,
      simulatedPrompt:
        "How did the one-foot hop rule change teamwork in your group today?",
      simulatedVoiceClips: [
        {
          clipId: "voice-04",
          label: "Anonymous Student Reflection #4 (Simulated)",
          durationSec: 12,
          transcript:
            "The rule slowed me down, so my classmates actually got to win rounds and stayed in the game.",
        },
      ],
    },
  ],

  // 4. SCHOOL PROGRESS RECORDS
  schoolProgress: {
    schoolLabel: "Sample Govt Primary & High School, Bengaluru (Simulated)",
    isSimulated: true,
    overallComparison: {
      baseline: {
        label: "Before Zoning (Single-ball / Chair Workaround) [Simulated]",
        activeStudentsPercent: 18,
        avgActiveMinutesPerPeriod: 5,
      },
      current: {
        label: "After 4 Weeks of Zoned Traditional Games [Simulated]",
        activeStudentsPercent: 88,
        avgActiveMinutesPerPeriod: 29,
      },
    },
    gradeBandProgress: [
      {
        gradeBand: "1-3",
        baselineActiveMins: 4,
        currentActiveMins: 28,
        anonymousInclusionPercent: 85,
        statusNote: "Simulated: Zero elimination increased active time",
      },
      {
        gradeBand: "4-6",
        baselineActiveMins: 6,
        currentActiveMins: 31,
        anonymousInclusionPercent: 90,
        statusNote: "Simulated: 4-zone split reduced sideline crowding",
      },
      {
        gradeBand: "7-10",
        baselineActiveMins: 5,
        currentActiveMins: 29,
        anonymousInclusionPercent: 87,
        statusNote: "Simulated: Pair-chasing improved peer participation",
      },
    ],
  },

  // 5. TEACHER EQUITY-CHECK CONFIG & RECORDS (EXTENSIBLE, ZERO-PII)
  equityConfig: {
    minGroupSize: 5,
    grades: ["Grade 3", "Grade 5", "Grade 7", "Grade 9"],
    genders: ["Girls", "Boys", "Other / Combined"],
    measures: [
      {
        id: "playgroundSpaceAccessPct",
        title: "Measure 1 — Playground Space Access",
        label: "% of group with active zone space (0–100%)",
        unit: "%",
        min: 0,
        max: 100,
        step: 1,
        isPercentage: true,
        helper:
          "Teacher estimate of group with active play space; excludes sidelines or waiting lines.",
      },
      {
        id: "equipmentAccessPct",
        title: "Measure 2 — Equipment Access",
        label: "% of group using balls/Lagori stones/chalk grids (0–100%)",
        unit: "%",
        min: 0,
        max: 100,
        step: 1,
        isPercentage: true,
        helper:
          "Share of group actively using shared or zero-cost gear; excludes teacher-only demos.",
      },
      {
        id: "avgActivityMins",
        title: "Measure 3 — Activity Time",
        label: "Avg active movement minutes in a 35-min period (0–35 mins)",
        unit: "mins",
        min: 0,
        max: 35,
        step: 1,
        isPercentage: false,
        helper:
          "Teacher estimate during structured PE period (max 35 mins); excludes unstructured recess.",
      },
      {
        id: "leadershipTurns",
        title: "Measure 4 — Leadership Turns",
        label: "Captain / zone-referee turns assigned this week (number >= 0)",
        unit: "turns",
        min: 0,
        max: null,
        step: 1,
        isPercentage: false,
        helper:
          "Count of rotating captain or zone-referee roles assigned to this group this week.",
      },
      {
        id: "competitionAccessPct",
        title: "Measure 5 — Competition Access",
        label: "% of group participating in inter-zone/school matches (0–100%)",
        unit: "%",
        min: 0,
        max: 100,
        step: 1,
        isPercentage: true,
        helper:
          "Share of group included in friendly inter-zone or school matches; excludes spectators.",
      },
    ],
  },

  equityRecords: [
    {
      id: "eq-001",
      isSimulated: true,
      schoolContext: "Kavalasandra Baseline (SIMULATED RECORD)",
      recordedDate: "2026-12-10",
      grade: "Grade 7",
      gender: "Girls",
      groupSize: 18,
      measures: {
        playgroundSpaceAccessPct: 28,
        equipmentAccessPct: 22,
        avgActivityMins: 9,
        leadershipTurns: 1,
        competitionAccessPct: 11,
      },
    },
    {
      id: "eq-002",
      isSimulated: true,
      schoolContext: "Kavalasandra Baseline (SIMULATED RECORD)",
      recordedDate: "2026-12-10",
      grade: "Grade 7",
      gender: "Boys",
      groupSize: 20,
      measures: {
        playgroundSpaceAccessPct: 85,
        equipmentAccessPct: 80,
        avgActivityMins: 28,
        leadershipTurns: 6,
        competitionAccessPct: 75,
      },
    },
    {
      id: "eq-003",
      isSimulated: true,
      schoolContext: "Kavalasandra Baseline (SIMULATED RECORD)",
      recordedDate: "2026-12-10",
      grade: "Grade 5",
      gender: "Girls",
      groupSize: 16,
      measures: {
        playgroundSpaceAccessPct: 35,
        equipmentAccessPct: 30,
        avgActivityMins: 12,
        leadershipTurns: 2,
        competitionAccessPct: 19,
      },
    },
    {
      id: "eq-004",
      isSimulated: true,
      schoolContext: "Kavalasandra Baseline (SIMULATED RECORD)",
      recordedDate: "2026-12-10",
      grade: "Grade 5",
      gender: "Boys",
      groupSize: 19,
      measures: {
        playgroundSpaceAccessPct: 82,
        equipmentAccessPct: 78,
        avgActivityMins: 27,
        leadershipTurns: 5,
        competitionAccessPct: 68,
      },
    },
  ],

  // Rule-based action prompts linked to each of the 5 equity measures
  // Kept separate from UI markup so thresholds and action text are easy to edit.
  equityActions: {
    spaceAccess: {
      threshold: 10, // Triggers when simulated gap >= 10%
      title: "Rotate Playground Zone Access",
      defaultText: "Split the courtyard into 4 zones and rotate Zone 1–2 access across groups each PE period so everyone gets open space."
    },
    equipmentAccess: {
      threshold: 10,
      title: "Share Equipment in Small Groups",
      defaultText: "Use a simple rotation or pair-share rule for balls and Lagori stones so each group holds gear during every round."
    },
    activityTime: {
      threshold: 5, // Triggers when simulated gap >= 5 mins
      title: "Protect Active Movement Time",
      defaultText: "Switch waiting-in-line games to continuous zero-elimination play (e.g., chalk grid or side zones) to keep more students moving."
    },
    leadershipTurns: {
      threshold: 2, // Triggers when simulated gap >= 2 turns
      title: "Rotate Captain & Referee Turns",
      defaultText: "Use a weekly turn list to rotate captain, scorekeeper, and zone-referee roles across different groups."
    },
    competitionAccess: {
      threshold: 10,
      title: "Balance Match & Game Entry",
      defaultText: "Run short mixed inter-zone rounds or friendly class matches so groups who play fewer official games get equal turn chances."
    }
  },
};

// --- Helper Selectors for Role Flows ---

/** Filter activities, wellbeing modules, and cohort progress for a specific grade band */
export function getContentByGradeBand(gradeBandId) {
  return {
    metadata: SIMULATED_RECORDS.metadata,
    gradeBand: SIMULATED_RECORDS.gradeBands.find((band) => band.id === gradeBandId) || null,
    activities: SIMULATED_RECORDS.activities.filter((item) => item.gradeBand === gradeBandId),
    wellbeingModules: SIMULATED_RECORDS.wellbeingModules.filter(
      (item) => item.gradeBand === gradeBandId
    ),
    progress:
      SIMULATED_RECORDS.schoolProgress.gradeBandProgress.find(
        (item) => item.gradeBand === gradeBandId
      ) || null,
  };
}

/** Return role-scoped simulated views without exposing any student personal data */
export function getRoleFlowPayload(role, gradeBandId = "4-6") {
  const scoped = getContentByGradeBand(gradeBandId);

  switch (role) {
    case "teacher":
      return {
        metadata: SIMULATED_RECORDS.metadata,
        role: "Teacher",
        gradeBands: SIMULATED_RECORDS.gradeBands,
        selectedBand: scoped.gradeBand,
        activities: scoped.activities,
        wellbeingModules: scoped.wellbeingModules,
        cohortProgress: scoped.progress,
        equityConfig: SIMULATED_RECORDS.equityConfig,
        equityRecords: SIMULATED_RECORDS.equityRecords,
        equityActions: SIMULATED_RECORDS.equityActions,
      };

    case "leader":
      return {
        metadata: SIMULATED_RECORDS.metadata,
        role: "School Leader",
        gradeBands: SIMULATED_RECORDS.gradeBands,
        schoolProgress: SIMULATED_RECORDS.schoolProgress,
        privacyNote: "Aggregated, anonymous simulated metrics only.",
      };

    case "student":
      return {
        metadata: SIMULATED_RECORDS.metadata,
        role: "Student",
        asksForPersonalDetails: false,
        gradeBands: SIMULATED_RECORDS.gradeBands,
        selectedBand: scoped.gradeBand,
        todayActivityPreview: scoped.activities[0] || null,
        wellbeingModule: scoped.wellbeingModules[0] || null,
      };

    default:
      return {
        metadata: SIMULATED_RECORDS.metadata,
        gradeBands: SIMULATED_RECORDS.gradeBands,
      };
  }
}

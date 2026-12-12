/**
 * SIMULATED SAMPLE DATA MODULE — Khel Kadam Prototype
 * ---------------------------------------------------
 * All records, scores, and school figures below are 100% invented placeholders
 * for prototype demonstration only—not real student data or verified findings.
 * Privacy rule: Zero student personal details collected; staff views use
 * anonymous aggregate cohort indicators only.
 */

export const SIMULATED_META = {
    datasetStatus: "SIMULATED_SAMPLE_DATA_ONLY",
    bannerLabel: "Simulated Prototype Data — Invented records for demonstration only",
    platform: "Khel Kadam — PE Inclusion and Wellbeing Platform",
    prototypeEntryUrl: "https://khel-kadam.netlify.app/role-entry/roleentry",
    collectsStudentPII: false,
};

export const GRADE_BANDS = [
    {
        id: "gb-1-3",
        label: "Grades 1–3",
        grades: [1, 2, 3],
        ageRangeApprox: "6–9 years",
        focusSummary:
            "Foundational movement, spatial awareness, turn-taking, and low-pressure active play.",
        curriculumAlignmentNote:
            "Aligned to foundational Health & Physical Education movement outcomes (simulated mapping).",
    },
    {
        id: "gb-4-6",
        label: "Grades 4–6",
        grades: [4, 5, 6],
        ageRangeApprox: "9–12 years",
        focusSummary:
            "Cooperative challenges, adaptable rules, shared roles, and confidence building.",
        curriculumAlignmentNote:
            "Aligned to upper-primary physical coordination and teamwork outcomes (simulated mapping).",
    },
    {
        id: "gb-7-10",
        label: "Grades 7–10",
        grades: [7, 8, 9, 10],
        ageRangeApprox: "12–16 years",
        focusSummary:
            "Inclusive team dynamics, peer encouragement, self-regulation, and leadership without exclusion.",
        curriculumAlignmentNote:
            "Aligned to secondary physical education and wellbeing competencies (simulated mapping).",
    },
];

export const ACTIVITIES = [
    {
        id: "act-01",
        isSimulated: true,
        gradeBandId: "gb-1-3",
        title: "Mirror & Animal Pathways",
        setupMinutes: 2,
        equipmentNeeded: ["None or chalk/ground markers only"],
        noChargingOrComplexGear: true,
        singleTeacherFriendly: true,
        howToRun: [
            "Mark two simple start and turnaround lines with chalk or existing ground landmarks.",
            "Call out movement styles (slow-motion walk, wide steps, balance freeze) where pairs mirror each other.",
            "Switch leaders every 60 seconds with zero elimination.",
        ],
        inclusionAdaptations: [
            "Seated, slow-pace, or short-distance options built into every round",
            "No elimination rounds so every child stays active",
        ],
        wellbeingTag: "Body awareness & belonging",
    },
    {
        id: "act-02",
        isSimulated: true,
        gradeBandId: "gb-4-6",
        title: "Three-Zone Cooperative Toss & Move",
        setupMinutes: 3,
        equipmentNeeded: ["1–2 soft balls, beanbags, or rolled cloth"],
        noChargingOrComplexGear: true,
        singleTeacherFriendly: true,
        howToRun: [
            "Divide the play area into three zones; every teammate must touch or pass before scoring.",
            "Teams earn bonus points for calling a teammate's name and encouraging quiet peers.",
            "Rotate zones every 4 minutes so no single group controls the game.",
        ],
        inclusionAdaptations: [
            "Points awarded for passes and encouragement rather than speed alone",
            "Adjustable target distance for different comfort and mobility levels",
        ],
        wellbeingTag: "Shared participation & teamwork",
    },
    {
        id: "act-03",
        isSimulated: true,
        gradeBandId: "gb-7-10",
        title: "Rotating Role Relay Circuit",
        setupMinutes: 4,
        equipmentNeeded: ["Cones, markers, or existing yard markers"],
        noChargingOrComplexGear: true,
        singleTeacherFriendly: true,
        howToRun: [
            "Set 3 simple stations (pace walk/jog, balance/pass, team strategy puzzle).",
            "Students rotate through Movement, Pacer, and Encourager roles each round.",
            "Teams set their own collective target rather than competing on speed alone.",
        ],
        inclusionAdaptations: [
            "Students rotate across movement, strategy, and encouragement roles",
            "Multiple difficulty lanes so fast and hesitant students both engage",
        ],
        wellbeingTag: "Confidence, agency & inclusion",
    },
];

export const WELLBEING_MODULES = [
    {
        id: "wb-01",
        isSimulated: true,
        gradeBandId: "gb-1-3",
        title: "Feeling Safe to Try",
        durationMinutes: 10,
        selFocus: "Self-awareness & emotional safety",
        teacherCirclePrompt:
            "Ask students to show a thumbs-up, sideways, or down for how comfortable they felt trying something new.",
        studentAnonymousOptions: ["Energised", "Okay", "Tired", "Left Out"],
        collectsPersonalData: false,
    },
    {
        id: "wb-02",
        isSimulated: true,
        gradeBandId: "gb-4-6",
        title: "Making Room for Everyone",
        durationMinutes: 12,
        selFocus: "Empathy & inclusive norms",
        teacherCirclePrompt:
            "Ask groups to name one rule tweak that helped a quieter classmate join in today.",
        studentAnonymousOptions: [
            "Someone passed to me",
            "I helped a teammate",
            "Rules felt fair",
            "Still felt left out",
        ],
        collectsPersonalData: false,
    },
    {
        id: "wb-03",
        isSimulated: true,
        gradeBandId: "gb-7-10",
        title: "Frustration Reset & Peer Support",
        durationMinutes: 15,
        selFocus: "Self-regulation & resilience",
        teacherCirclePrompt:
            "Facilitate a 3-minute cooldown reflection on handling pressure without blaming teammates.",
        studentAnonymousOptions: [
            "Stayed calm under pressure",
            "Supported a peer",
            "Needed a reset break",
            "Felt sidelined",
        ],
        collectsPersonalData: false,
    },
];

export const SCHOOL_PROGRESS = [
    {
        id: "prog-gb-1-3",
        isSimulated: true,
        dataDisclaimer:
            "Simulated cohort values illustrating an inclusion gap and change over time—not real findings.",
        gradeBandId: "gb-1-3",
        cohortLabel: "Grades 1–3 (Simulated Cohort)",
        baselineActiveParticipationPct: 52,
        currentActiveParticipationPct: 78,
        baselineEdgeSittingGapPct: 48,
        currentEdgeSittingGapPct: 22,
        sessionsLoggedSimulated: 8,
    },
    {
        id: "prog-gb-4-6",
        isSimulated: true,
        dataDisclaimer:
            "Simulated cohort values illustrating an inclusion gap and change over time—not real findings.",
        gradeBandId: "gb-4-6",
        cohortLabel: "Grades 4–6 (Simulated Cohort)",
        baselineActiveParticipationPct: 46,
        currentActiveParticipationPct: 74,
        baselineEdgeSittingGapPct: 54,
        currentEdgeSittingGapPct: 26,
        sessionsLoggedSimulated: 8,
    },
    {
        id: "prog-gb-7-10",
        isSimulated: true,
        dataDisclaimer:
            "Simulated cohort values illustrating an inclusion gap and change over time—not real findings.",
        gradeBandId: "gb-7-10",
        cohortLabel: "Grades 7–10 (Simulated Cohort)",
        baselineActiveParticipationPct: 41,
        currentActiveParticipationPct: 69,
        baselineEdgeSittingGapPct: 59,
        currentEdgeSittingGapPct: 31,
        sessionsLoggedSimulated: 7,
    },
];

// --- Helper Selectors for Role Flows ---

/** Filter activities, wellbeing modules, and progress for a specific grade band */
export function getContentByGradeBand(gradeBandId) {
    return {
        meta: SIMULATED_META,
        gradeBand: GRADE_BANDS.find((band) => band.id === gradeBandId) || null,
        activities: ACTIVITIES.filter((item) => item.gradeBandId === gradeBandId),
        wellbeingModules: WELLBEING_MODULES.filter((item) => item.gradeBandId === gradeBandId),
        progress: SCHOOL_PROGRESS.find((item) => item.gradeBandId === gradeBandId) || null,
    };
}

/** Return role-scoped simulated views without exposing any student personal data */
export function getRoleFlowPayload(role, gradeBandId = "gb-4-6") {
    const scoped = getContentByGradeBand(gradeBandId);

    switch (role) {
        case "teacher":
            return {
                meta: SIMULATED_META,
                role: "Teacher",
                gradeBands: GRADE_BANDS,
                selectedBand: scoped.gradeBand,
                activities: scoped.activities,
                wellbeingModules: scoped.wellbeingModules,
                anonymousCohortSnapshot: scoped.progress,
            };

        case "leader":
            return {
                meta: SIMULATED_META,
                role: "School Leader",
                gradeBands: GRADE_BANDS,
                schoolProgressOverview: SCHOOL_PROGRESS,
                privacyNote: "Aggregated, anonymous simulated metrics only.",
            };

        case "student":
            return {
                meta: SIMULATED_META,
                role: "Student",
                asksForPersonalDetails: false,
                gradeBands: GRADE_BANDS,
                selectedBand: scoped.gradeBand,
                todayActivityPreview: scoped.activities[0] || null,
                anonymousCheckInModule: scoped.wellbeingModules[0] || null,
            };

        default:
            return {
                meta: SIMULATED_META,
                gradeBands: GRADE_BANDS,
            };
    }
}
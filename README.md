# Khel-Kadam
Khel Kadam — A mobile-first PE Inclusion &amp; Wellbeing web prototype for Indian government schools (Grades 1–10), developed in alignment with Dream a Dream's Thriving Schools initiative. Features zero-equipment traditional games, asymmetric inclusion rules, and privacy-first anonymous student voice reflections (Simulated Prototype).

## Task 2 Update: Teacher Equity-Check Form (Simulated Aggregate Tracking)
The Teacher Portal (`teacher-activities/TeacherActivities.html`) now includes sub-navigation tabs (**Zoned Activities** and **Equity Check Form**) for mobile-first (`360px–412px`) aggregate equity tracking:

1. **Five Aggregate Equity Measures (by Grade & Gender Group):**
   - **Playground Space Access (%)**: Share of group with active zone space (`0–100%`).
   - **Equipment Access (%)**: Share of group using balls, Lagori stones, or chalk grids (`0–100%`).
   - **Active Movement Time (mins/35m)**: Average active movement minutes in a 35-minute PE period (`0–35 mins`).
   - **Leadership & Captain Turns (count)**: Captain or zone-referee turns assigned this week (`>= 0`).
   - **Competition & Match Access (%)**: Share of group participating in inter-zone or school matches (`0–100%`).
2. **Privacy & Anti-Identification Guardrails:**
   - Zero PII: No student names, roll numbers, or individual health/fitness results are collected.
   - Enforces a minimum aggregate group size (`groupSize >= 5`) and ensures active counts never exceed total group headcount.
   - All baseline and submitted entries are explicitly labeled as `SIMULATED RECORD` / `SIMULATED SAMPLE DATA ONLY`.
3. **Config-Driven Extensibility (`src/data/simulatedData.js`):**
   - `SIMULATED_RECORDS.equityConfig` (Grades, Genders, `minGroupSize: 5`, and the 5 measure definitions with helper/limit notes) and `SIMULATED_RECORDS.equityRecords` (Kavalasandra Boys vs. Girls baseline + newly submitted entries) are stored separately from HTML layout code so categories and measures can be updated without editing markup.

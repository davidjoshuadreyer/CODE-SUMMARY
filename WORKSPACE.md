# Tesselate study workspace

Open `index.html` through your usual local static server or the deployed site. The dashboard uses plain HTML, CSS, and JavaScript; there is no build step. Optional online storage uses the pinned Supabase browser SDK loaded from jsDelivr.

## Everyday use

1. Choose **Active semester → New semester** or use the semester initialized from today's date.
2. Select **Add course** and enter the code, name, and semester. **Edit course** can move a course to a different semester. Older semesters remain in **Past semesters**, and the selector can make them active again.
3. Open a course and **Upload references**. Multi-file selection and drag/drop are supported. Files start as **Unused**. Uploads from the global library can be left unassigned.
4. **Manage** a reference to add notes or mark it **In progress**.
5. **Add study page** to write plain-text notes or link a page, quiz, lab report, or exam. Select the reference materials used. Alternatively, open a reference and select the existing study pages made from it.
6. A reference becomes **Converted** whenever at least one study page links to it. Removing its last link restores the previous progress. This is a tracking workflow; it does not automatically generate summaries or quizzes.

The four original courses are grouped under Winter 2026 based on their existing course materials. ENGR 290 Materials and Thermodynamics is under Fall 2026. Its final covers second-half thermodynamics. The course includes four worked assignments, a thermodynamics final guide and question bank, and a separate materials midterm pack. The written practice final at `engr290/final-practice.html` has two five-question papers, optional exercises and Paper C, a two-question Rankine set. Paper C links to `#c1` (Assignment 4 Q2) and `#c2` (Potter & Scott 6.2). Each uses final hint 5 and its corresponding Paper A setup estimate. All papers get 36 minutes per question. Edit `final-questions.js` and `final-figures.js` for the questions, tables and drawings. The steps in `final-guide.js` use the zero-based index of the matching property table on each question. Keep `final-notation.js` in sync with the givens and step order. The screen and print legends use the same definitions. The worked hints, Paper A variations and three-page hint sheet share the cases in [final-by-hint.js](engr290/final-by-hint.js). Print [the hint sheet](dev/engr290-final/print-hints.html) to `engr290/final-by-hint.pdf` with Chromium, CSS page size, backgrounds on, scale 100% and no headers or footers. The PDF opens to page 1 for Q1–2 and page 2 for Q3–5. Page 3 collects the Paper A variations shown under Likely twists. Use the same print settings for [Paper C](dev/engr290-final/print-paper-c.html) and save the single page to `engr290/final-paper-c.pdf`. To refresh the other reference PDFs, run `tectonic -X compile final-handcopy.tex -o ../../engr290`, `tectonic -X compile final-formula-sheet.tex -o ../../engr290` and `tectonic -X compile final-textbook-matches.tex -o ../../engr290` from `dev/engr290-final`. Notes, completion and timers stay in this browser. All old page URLs remain intact. The catalog also exposes Statistics and lab reports that weren't previously linked from the home page. Existing PDFs start as **Needs review**, since their conversion history is unknown.

## Storage and backups

New courses, notes, reference metadata, and uploaded file bytes always save locally in IndexedDB. To also store them privately online, open **Online storage**, sign in with Google, and select **Save this device online**. This uploads existing originals and enables automatic online saves for subsequent edits and uploads while that account is signed in. The status changes to **Saved online** only after both files and the workspace restore point are saved. Failed uploads leave the local copy intact; use **Save this device online** to retry. A reconnection also retries pending changes.

On another device, sign in and **Load** an online restore point. Loading replaces the local workspace, downloads and verifies originals, and retains a local recovery copy accessible through **Recover workspace from before last online restore**. Loading is explicit, not a live collaborative merge: use the latest restore point before working on another device. Each save creates a separate restore point rather than overwriting another device's work. The panel lists the 20 newest versions. Older restore points and their original files remain stored until an administrator removes them. Identical original bytes are deduplicated within an account.

Without signing in and making the first online save, the workspace remains local. Localhost and the deployed domain have separate local copies. No material is automatically published or committed to the repository. Quiz progress and World pages retain their existing code and tables; Google sign-in shares the site's existing Supabase session.

### One-time Supabase setup

1. Open https://supabase.com/dashboard/project/xsscvdooviztaxzuwbmr/sql/new and run **dev/supabase_workspace_storage.sql**. It creates the private `workspace-references` bucket and the `tesselate_workspace_snapshots` table, with authenticated users restricted to their own rows and file paths.
2. Under **Authentication → URL Configuration → Redirect URLs**, allow `https://tesselate.ca/index.html` (and the exact localhost URL if testing locally).
3. Sign in on the site, save a small reference online, then load it in a second browser signed in to the same account. Confirm that a different account cannot see the restore point or download its files. The app's public key cannot perform the initial schema/policy setup; no service key belongs in the browser.

Cloud adapters and UI are covered by mocked tests, including failure/retry, account path checks, integrity verification, automatic saves, and recovery. Live storage and RLS verification must be completed after running this SQL. Storage and bandwidth use your existing Supabase plan; this change does not upgrade it.

Use **Export backup** regularly, especially before clearing browser data or changing devices. It downloads JSON containing workspace metadata and every uploaded original. Built-in repository files are linked, not duplicated in the backup. **Restore backup** validates the file and offers a merge: matching IDs are updated, unrelated entries remain, and uploaded bytes are restored. Keep backups private if your source files are private. Large backups require enough browser memory to encode/decode their files.

Uploads are limited to 50 MB per file and 100 MB per batch; both browser capacity and your Supabase plan apply. Quota failures leave the prior local state intact. Stale tabs cannot overwrite changes saved by another tab; reload the stale tab before saving.

## Updating the public catalog

- `index.html`: accessible application shell and navigation.
- `assets/workspace/workspace.css`: responsive light/dark styling.
- `assets/workspace/workspace.js`: routing, forms, source relationships, IndexedDB transactions, and backup handling.
- `assets/workspace/cloud.js`: Google sign-in, private original uploads, and verified online restore points.
- `dev/supabase_workspace_storage.sql`: online table, private bucket, and access policies.
- `assets/workspace/catalog.js`: generated public course/page/reference catalog.
- `dev/build-workspace-catalog.cjs`: course definitions and filesystem indexing.

To add shared, repository-backed material, place the files in the appropriate course directory, update course definitions in the generator when needed, and run:

```sh
node dev/build-workspace-catalog.cjs
```

The generator includes HTML pages directly within course folders and PDFs within its configured reference directories. ENGR 290 also indexes its original DOCX and PPTX sources. Edit `engr290/content.json`, run `node dev/build-engr290.cjs`, then rebuild the catalog to update its static lessons and browser question bank. Quiz and test attempts save separately in localStorage; they are not included in workspace backups or online saves. New catalog entries merge into existing browser workspaces without replacing personal edits. Commit/deploy the referenced files together with the catalog; this workspace currently includes pre-existing untracked study material. To publish a wholly new course for everyone, add its definition and directory mapping in the generator. Courses added through the UI are personal to the browser.

## Verification

COMP 139E is in Fall 2026. `comp139e/workspace` is the portable copy of the existing C++/MATLAB setup (sources, lab starters, references, CMake, VS Code tasks, and local Python dashboard). The hosted Code Desk edits and runs 83 C++ projects plus a scratchpad through the public Judge0 CE API. It also displays the two MATLAB labs (MATLAB execution is separate). Source edits and stdin persist in browser localStorage, separate from workspace backups. Compile & run sends only the selected program files and input to Judge0; no credentials or local server are needed. Input is batched and ends with EOF. Each run has fresh fixture files, 5 seconds CPU / 10 seconds wall time, and a 90-second client wait deadline. Stop waiting cancels polling, not remote execution. File exercise output is appended to the console. Service outages and rate limits preserve edits. The optional local dashboard supports interactive input, EOF/stop, and native debugging. `comp139e/setup.html` explains launching it and provides a source-only ZIP. No local service is exposed remotely. The original course folder is preserved; completed submission folders and generated builds are not imported.

To refresh from the original setup, run `python dev/import-comp139e.py PATH_TO_Template/COMP139E`, `node dev/build-comp139e.cjs`, `python dev/package-comp139e.py`, and `node dev/build-workspace-catalog.cjs`. The builder generates independent online recipes with `dev/build-comp139e-online.cjs` and also adds selection links to the downloadable dashboard. The 18 lesson pages use the existing tutorial guide and commented code; 36 original practice questions live in `dev/comp139e-content.cjs`. Source files keep C++ syntax, while mathematical formulas use typeset fractions. Run `dev/comp139e-smoke.cjs` for hosted UI checks. `node dev/comp139e-online-build-check.cjs` compiles and links every online recipe with GCC. Serve the repo on port 8765 and run `node dev/comp139e-online-smoke.cjs --live` for real remote compilation, input, files, errors, saved drafts, and resilience checks (omit `--live` for mocked API checks). Override `COMP139E_TEST_URL` to verify the deployed desk. The protocol is documented at https://ce.judge0.com/. Build the imported workspace with its `scripts/build.ps1` and run `scripts/check_tutorials.py`, `scripts/check_examples.py`, and `scripts/check_dashboard.py` inside it to verify native behavior. MATLAB execution needs MATLAB and is not covered by these checks.

MATH 250B is in Fall 2026 and uses the supplied Fall 2025 PDFs as references. Its eight lessons and 48 original practice questions cover multivariable and vector calculus. Edit `dev/math250b-content.cjs`, run `node dev/build-math250b.cjs`, and then run `node dev/build-workspace-catalog.cjs`. The builder validates TeX and renders static lesson equations with KaTeX; local KaTeX assets also render interactive questions and feedback, with no CDN needed. The shared practice engine keeps each course's attempts in separate localStorage entries. `dev/math250b-smoke.cjs` verifies equations, all question answers, persistence, timed tests, and mobile layouts. As with ENGR 290, practice attempts are separate from workspace backups.

`dev/workspace-smoke.cjs` runs against a temporary local server and isolated Chrome contexts, covering catalog paths, course creation, uploads, persistent file bytes, reference linking/unlinking, note rendering, filtering, backup restore, invalid URLs/backups, stale-tab conflicts, and responsive layout. It does not touch your regular browser profile.

Install Playwright separately if it is not available; the site itself does not need it. Example in PowerShell:

```powershell
npm install --prefix "$env:TEMP\tesselate-browser-check" --no-audit --no-fund playwright
$env:NODE_PATH = "$env:TEMP\tesselate-browser-check\node_modules"
node dev/workspace-smoke.cjs
node dev/workspace-cloud-test.cjs
```

This uses an installed Chrome browser. Screenshots and a test backup are written under the system temporary directory in `tesselate-workspace-check`.

COMP 139E beginner support: `comp139e/beginner.js` supplies escaped C++ syntax colours, reading explanations, and tips for all 18 tutorials. `beginner-desk.js` synchronizes an accessible textarea with its coloured display and line numbers; compilation always uses the original textarea text. Beginner explanations default on and can be hidden with a saved browser preference. The line guide is a lexical reading aid, not a debugger or a full C++ parser. Lesson examples use the same renderer at build time. Run `node dev/comp139e-beginner-check.cjs` with Playwright and the local server on port 8765 to check text preservation, explanations, scrolling, themes, persistence, and mobile layout.

## MATH 252 course library

MATH 252 Applied Differential Equations is in Fall 2026. `math252/materials.json` records all 52 distinct resources linked from Gilles Cazelais’s course and notes pages on September 22, 2026, including 44 original PDFs (566 pages). Original URLs and download metadata are retained. A Desmos graph image is also preserved locally. The seven remaining items link to videos, further reading, and suggested homework. The homework page cites the 10th textbook edition while the notes page cites the 11th; the library displays this distinction. The catalog keeps originals unreviewed until users link actual study pages, rather than marking everything converted merely because the library lists it.

Run `node dev/build-math252.cjs` and `node dev/build-workspace-catalog.cjs` after changing the manifest or materials. The static library works without JavaScript; JavaScript adds filtering and the shared theme control. PDFs are preserved unmodified. No recurring sync is configured.

### MATH 252 simplified lessons

`dev/math252-lessons.cjs` contains 21 original beginner lessons in five units, 27 worked examples, and 21 practice problems with revealable worked solutions. Each lesson includes prerequisites, method selection, a checklist, explicit steps, an answer check, a common mistake, previous/next navigation, and source PDF links. `math252/lessons.html` is the searchable entry point and method chooser; `math252/review.html` remains the original source library.

Run `node dev/build-math252-lessons.cjs`, `node dev/build-math252.cjs`, and `node dev/build-workspace-catalog.cjs`. The lesson builder validates every TeX expression and renders KaTeX HTML/MathML at build time using the existing local fonts. Lessons, navigation, and native solution disclosures work without JavaScript; JavaScript adds topic filtering and theme selection. The manifest links lessons to their source reference IDs in the workspace. `dev/check-math252-math.py` uses SymPy to verify the worked example results, IVP conditions, transform pairs, and series recurrences.

## Fall 2026 D2L index (September 23)

`dev/d2l-materials.cjs` records verified visible material titles and source URLs for all six Fall courses. It contains 38 Physics topics, 26 Circuits topics, six Engineering references, 42 Computing topics, and five Math resource/assignment links. D2L links require the student's existing Camosun access; no credentials, grades, submissions, or class lists are stored. Source files were not downloaded by this import. Empty or unreleased modules are not presented as completed content. Links are a dated snapshot, not an automatic sync.

Run `node dev/build-fall-courses.cjs` and `node dev/build-workspace-catalog.cjs` after editing the source manifests. The first command builds six searchable material libraries and six original introductory Physics/Circuits lessons with typeset equations and labeled diagrams. Related D2L topic links are contextual reading, not claims that the instructor's file contents were reproduced. The previously created Physics Tutorial 2 worked-solutions PDF is included. Existing Math, Engineering, and Computing lessons remain intact. Existing browser workspaces receive new catalog entries without overwriting personal edits.

## September 23 course learning paths

Course pages now open on ordered **Lessons**, with separate **Practice**, **References**, and **My pages & tools** views. The managed path is read from `assets/workspace/learning-paths.js`, so existing personal course/page edits are not overwritten. Rebuild with `node dev/build-learning-paths.cjs`.

Physics source package: `2026F PHYS-210-X01A - Electricity and Magnetism - 9232026 - 112 PM.zip`, supplied by the user. The source package and the full Young/Freedman textbook remain outside this public repository. D2L originals remain authenticated links.

`dev/physics-course.cjs` contains 13 concise guides spanning the Fall 2026 syllabus and 14-week timeline, including a lab-skills companion. `dev/physics-practice.cjs` contains all seven problems from Homework 1 and 2 (source numbers 21.1, 21.3, 21.9, 21.63, 21.65, 21.78, 21.79). Values and requests are preserved; prompts and explanations are rewritten. Each answer and method was visually compared against the supplied instructor solution PDFs. Page references in the practice UI refer to those PDFs, not the 15th edition textbook. Other lesson examples are original practice, not claimed as instructor solutions.

Build: `node dev/build-physics-course.cjs`, `node dev/build-learning-paths.cjs`, then `node dev/build-workspace-catalog.cjs`. `build-fall-courses.cjs` also invokes the first two to avoid replacing the Physics hub with its old introduction. Verify with `node dev/check-physics-course.cjs`.

Practice notes and self-checks use the `tesselate-phys210-practice-v1:` localStorage namespace. They are browser-local and are not included in workspace cloud backup. A storage failure leaves practice usable and is reported in the status line. Numeric answer checks cover the specifically labelled result, allow 2% rounding, and never gate access to solutions.

Coverage is explicit in the learning-path data: Engineering includes the materials midterm and the second-half thermodynamics final, Circuits has three introductory lessons, and Calculus uses the supplied 2025 references. These are not represented as full current-course conversions.

## Daily study planner

`study.html` is the signed-in planner linked from the workspace sidebar. It shares
Google/Supabase authentication with the workspace. The Fall 2026 schedule facts
in `study-data.js` were checked on September 27, 2026; source URLs and
posted/planned/derived/unknown distinctions are retained. It is not a live D2L
integration. Personal preferences and imported submission states are seeded
privately through the dashboard, never in the public repository.

Run `dev/supabase_study_plan.sql` once for a new Supabase project. The deployed
project already has this migration. `tesselate_study_items` uses `(user_id,key)`
rows with RLS for the authenticated owner, no anonymous privileges, and no client
delete grant. Keys contain settings, event overrides/custom events, per-assignment
status, per-topic confidence, daily plans, and individual task completion. Each
write checks the previous revision; conflicts prompt a refresh instead of
silently overwriting another device. Writes are confirmed online before the UI
claims they saved. There is no offline progress queue or public progress storage.

`study-engine.js` caps work at the personal daily budget, mixes assignment work
with active recall, prioritizes upcoming tests and weaker topics, sets finish
targets two days early, and pulls break-adjacent deadlines before the break. The
site saves a stable checklist on the first visit each day (Vancouver time).
Future dates are previews using current progress. Replanning retains completed
blocks; missed assignment work remains eligible without creating an unlimited
backlog of old daily tasks. FSRS-6 schedules each studied topic independently
from flashcards, using Again/Hard/Good/Easy recall ratings and a 90% retention
target. Labelled colours show recall priorities per course and topic. Checking
a block records study without inventing a recall grade or submitting coursework.
The morning recall set offers up to ten multiple-choice questions. Its default
midterm-prep mode uses 36 original questions refreshed October 24, 2026 from
the available course lessons and worksheets, including unstudied topics. Due
reviews take priority and courses are balanced. Studied-only and all-topic modes
remain available; each mode keeps its own daily set without replacing old sets. It saves each answer,
resumes unfinished sets, and adjusts card intervals based on correctness and
uncertainty. The bank has 224 questions covering all current topic entries;
users can select a course, topic, or include unstudied material. Quick-check
accuracy and session history are recorded separately from whole-topic mastery.
See `dev/STUDY-FSRS.md` for record types, legacy handling, and verification.

Only MATH 250B and ECET scopes are explicitly confirmed in the imported sources;
PHYS and MATH 252 topic links are pacing-based suggestions. Editing a test's
coverage uses the new text and source instead of silently retaining old topic
links. ENGR/COMP midterms and individual finals remain undated until confirmed.

Validation: `node dev/study-engine-test.cjs`, `node dev/study-cloud-test.cjs`,
and `node dev/workspace-cloud-test.cjs`. Browser checks use an isolated local
fixture so sample completions never become the student's actual progress.
Live SQL verifies RLS owner reads, cross-account isolation, and anonymous denial.

## Worked references (September 27, 2026)

`solutions.html` links from daily tasks and Upcoming by stable event ID. Prepared content: MATH 250B Assignment 1, MATH 252 Assignment 1, ENGR Assignment 1 (vacancy-data ambiguity flagged), Physics lab analysis guides, and COMP Labs 3–9 reference implementations. C++ Labs 3–7 compiled; Lab 3 passed seven instructor tests. MATLAB implementations are reviewed but unexecuted. Released Physics HW1–2 and ECET PS1–3 solutions link to D2L. Physics HW3–13 now contain 80 question-by-question references, with checked edition translations and original worked answers for unmatched questions. ECET Lab 4 includes the nominal voltage table, potentiometer ranges and circuit diagram; measurements remain student-entered. Other items explicitly remain unprepared pending exact handouts.

The user-provided Physics manual is **not in Git or public hosting**. At the owner’s explicit request, its 466 page images and manifest are now also in `tesselate_shared_reference_items`, readable by all authenticated Tesselate users. Anonymous reads and all student writes are denied. Only the approved manual keys were copied; personal study records keep their owner-only policies. The viewer prefers the shared manifest/pages and falls back to private imports if no shared manifest exists. A prepared private bundle can still import page JPEGs into owner-filtered `tesselate_study_items` keys `refpage/phys-manual/<page>`; its manifest appears only after all pages save. The daily planner excludes refpage keys at query time. The viewer fetches one page on demand and clears it on sign-out. Imports are repeatable after a failure. Homework buttons use curated PDF-page mappings because the handout and manual editions differ. The general OCR-based problem index may include cross-references; browse adjacent pages for continued solutions. D2L PDF.js viewers supplied the exact homework questions even when direct attachment downloads failed. No service role key or new persistent credential is used.

Checks: `node dev/solutions-test.cjs`, `node dev/reference-cloud-test.cjs`, `node dev/shared-reference-test.cjs`, and existing study/cloud tests. The shared-library SQL access audit uses two unrelated authenticated identities, verifies private-study isolation, rejects shared writes, and rejects anonymous reads. All audit writes are rolled back.


## ECET 250E Lab 5

`ecet250e/lab5.html` provides a step-by-step bench guide, wiring diagrams, readings, backups and CSV export. `lab5-calculations.html` explains the calculations and links the report template. Signed-in progress uses the existing private `tesselate_progress` row under `__ecet250_lab5`. Account-scoped local drafts retain offline edits. Guest readings require explicit import. The shared `assets/account-progress.js` helper uses compare-and-swap updates to preserve unrelated quiz data. Run `node dev/lab5-account-test.cjs` to verify conflict handling, account isolation and offline recovery.

## Assignment navigation and October 7 walkthroughs

Every course workspace has an **Assignments & solutions** tab, with shareable routes such as `index.html#course/phys210/assignments`. Six active courses also have `assignments.html` directories linked from their lesson hubs. The lists combine scheduled assignment/lab sources with available walkthroughs, PDFs, instructor keys, and signed-in references; missing solutions are explicitly labelled. They contain no student submissions, grades, or inferred completion status.

`dev/assignment-walkthroughs.cjs` contains the checked ECET Problem Set 5 and Physics Homework 5 explanations. Rebuild their HTML with `node dev/build-assignment-walkthroughs.cjs`. After changing solution entries or rebuilding course hubs, run `node dev/build-assignment-index.cjs` and `node dev/build-workspace-catalog.cjs`. The assignment-index builder restores hub links and writes `assets/workspace/assignments-data.js`. Printable keys are linked beside each walkthrough. ECET circuit reductions were independently checked by nodal equations, and the 6.60 expressions satisfy KCL, the inductor voltage relation, and the initial condition. Phone layout, equation rendering, tab switching, reloadable routes, and local links were checked.

## Physics Experiment 7 report builder

`phys210/lab7.html` walks through setup, nineteen length readings, variable-diameter readings, uncertainty analysis, discussion and export. It uses the manual's Experiment 7 (L7-1–L7-4). Measurements are never prefilled. Part A target lengths and Part B's specified `(10.0 ± 0.1) m` are editable defaults. Nominal AWG diameters require an explicit action. Best-fit lines retain the intercept; optional slope limits come from intersecting all uncertainty rectangles, with the conservative first-order uncertainty convention stated in the UI. Incomplete work remains a labelled draft.

The existing owner-restricted progress row stores this lab under `__phys210_lab7`. Account-scoped drafts, pending field patches, explicit guest import and compare-and-swap saves follow the Lab 5 pattern. Excel and Word files are generated in the browser. The workbook has formula-driven results and native scatter charts with custom error bars and trendlines; the report includes the current graphs and the student's written discussion. JSON backups and print-to-PDF are also available. No submission, AI-written observations or measured results are inferred.

Run `node dev/lab7-account-test.cjs` and `node dev/lab7-test.cjs` (the latter needs `exceljs@4.4.0` and `jszip@3.10.1` on `NODE_PATH`). Synthetic test data are written only to a temporary directory. Browser checks should use localhost guest storage, never a real account's measurements. `assets/vendor/lab-export` contains the browser builds of ExcelJS 4.4.0, docx 9.5.1 and JSZip 3.10.1 with their licenses; libraries load only on export. Site development uses the existing repository and hosting, not a separate Sites project.

Experiment 7 report styling: `phys210/lab7-figures/` contains labelled setup, length-path, and analysis SVGs. Procedure figures are included in the live report preview, print/PDF, and Word export. The page uses serif report typography, ruled tables, and numbered report sections.

## Studio + Fieldnotes design (October 15, 2026)

The workspace, planner, and reference viewer use the Studio layout; course hubs and lesson pages use Fieldnotes typography. Shared colors, fonts, and light/dark tokens live in `assets/design/tokens.css`. `workspace.css` imports `studio.css`, and `engr290/course.css` imports `fieldnotes.css`; existing course generators inherit the new design through those entry points. The wave and lattice SVGs are original decorative artwork, not measurements or progress indicators.

The home feature links to an actual course in the selected semester and the daily plan. Course/page/reference counts remain derived from the existing workspace state. No sample completion percentages, new storage keys, data migrations, or account changes are introduced. Existing course URLs and functional JavaScript are retained.

Older standalone study pages and tools use `assets/design/legacy.css`, which preserves their specialized layouts and print styles. After rebuilding any standalone legacy pages, run `node dev/apply-design.cjs` to restore that stylesheet link. The script is idempotent. World/game experiences and source files such as PDFs remain separate from the study-interface design.

Validation: JavaScript syntax, existing cloud adapter contract tests, planner engine, memory scheduling and recall tests; browser checks of workspace navigation, course tabs, dialogs, reference filtering, lesson disclosures, dark appearance, and representative 390px mobile layouts. Planner tests use the repository's pinned browser FSRS bundle through a temporary Node module alias when the npm dependency is absent locally. Signed-in cloud UI is not exercised by the visual checks.

Midterm-prep questions live in `dev/midterm-recall-content.cjs`; regenerate with
`node dev/build-study-mcq.cjs`. This content refresh does not verify D2L dates or
claim confirmed exam coverage. The existing September schedule snapshot remains
labelled separately. Circuits lesson aliases include the new worked-library entry.

## ENGR 290 assignment reps

The December 6 ENGR 290 update indexes the posted D2L content through Week 14. The final guide is at `engr290/final.html`. Rebuild it and both practice banks with `node dev/build-engr290.cjs`, and rebuild the worked pages with `node dev/build-engr290-solutions.cjs 3 4`. The worked PDFs use the print stylesheet on those pages. Use `--course=engr290` with the fall course, assignment index, learning path and catalog builders for a course-only refresh. Rebuild the planner recall bank with `node dev/build-study-mcq.cjs` after the learning paths.

`engr290/assignment-practice.html` provides 42 multiple-choice questions covering all six Assignment 1 and fourteen Assignment 2 problems, verified against D2L on October 26, 2026. Edit `dev/build-engr290-reps.cjs` and run it to rebuild the bank. Graph readings are approximate and stated explicitly; Assignment 2 Q5(c)'s apparent key error is explained. Progress uses `engr290-assignment-reps-v1` in browser localStorage, separate from account backups. Hints count as assisted, revealed answers do not count as correct, and missed/assisted questions can be retried.


## Physics Midterm 2 (October 28, 2026)

`phys210/midterm-2.html` maps the October 30 exam hints to 24 homework questions, 33 tutorial questions, and 29 additional textbook solutions. It includes potential/energy practice, both announced bonuses, edition translations, and a small-angle tilted-plate capacitance solver. The angle prediction is identified separately from the D2L announcement.

Rebuild with `node dev/build-physics-midterm2.cjs`; original additional explanations live in `dev/physics-midterm2-extra.cjs`. Existing homework/tutorial data remain the sources of their worked explanations. The textbook manual is not copied into public assets: checked `solutions.html?manualPage=N#manual-image` links use the existing authenticated reference viewer and its account guards. Review checks use browser-local `tesselate-phys210-midterm2-reviewed-v1`.

Run `node dev/check-physics-midterm2.cjs`, `node dev/check-physics-course.cjs`, and `node dev/solutions-test.cjs`. The midterm check covers static links, question coverage, independent Gauss quadrature, numerical strip integration, capacitor conservation and direct manual-page parsing. Browser verification covers combined filters, disclosures, persistent checks, infeasible calculator inputs, phone layout and the physics workspace entry.

### Midterm 2 original screenshots

The Midterm 2 page displays individually cropped original questions for all 86 entries, including required diagrams and continuations. Eighteen questions from Tutorials 4–5 also show the instructor’s posted D2L solution crops. The Tutorial Solutions module listed only Tutorials 1–5 when checked October 28; no 6–7 solution file was available. Tutorial 5’s key labels the matching questions P25.x. The original scan for Q16 correctly reads 45.0 kV.

Reviewed rectangles live in `dev/physics-midterm2-crops.json`. Run the bundled Python with `dev/build-physics-midterm-crops.py --downloads PATH`, then `node dev/build-physics-midterm2.cjs`. This requires the supplied textbook, solutions manual, and the downloaded `4 P210 Solutions 4 2022.pdf` and `5 P210 Solutions to Tutorial 5 2022.pdf`; tutorial questions and saved homework page sources are in the repository. Question/tutorial crops and their metadata are public assets in `phys210/midterm-crops/`. The old question-image command delegates to this crop builder.

`midterm-2-images.js` retrieves matched textbook solutions through the existing authenticated reference service and crops them in a browser canvas using `midterm-2-manual-crops.json`. No manual image bytes are committed. Account changes clear images and cancel pending requests, including image decoding. The cropped manual sequences include the graph on page 100 for 22.52 and the beginning on page 114 for 23.1. All crop contact sheets were visually checked; the source scans remain unaltered. Full-size images open through the existing zoom dialog.

### Midterm 2 practice papers (October 29)

`phys210/practice-tests.html` is linked from the Midterm 2 map and Physics catalog. It offers 8 main papers (one collision, Gauss, network and dielectric question; choose 3), 6 separate bonus papers (sphere + dielectric), 2 angle-related papers and 11 supplementary papers. All 86 existing question IDs appear at least once. Exact reviewed image crops preserve source wording, numbers, choices and diagrams; no new question variants are invented. The three genuine collision questions repeat across main papers; work-along-a-path HW23.1 is supplementary. Tutorial 4 Q4 is cylindrical, so it is supplementary rather than placed in a spherical bonus.

D2L's latest announcement was re-read October 29 and still specifies choose 3 of 4 plus 2 bonuses. The October 2 CK1 file (`viewContent/5481071`) contains four handwritten solution pages, not its printed question paper. The older posted sample (`viewContent/5448812`) is legal size (612 × 1008 points), with Times New Roman 12-point body metadata. Practice PDFs use that heading/rule style and legal size, while preserving source-crop typography. No claim of exact current exam typography, time or marks is made. Time/marks fields are blank. Angle papers contain exact related questions, not a fabricated tilted-plate question; the existing angle lesson remains linked.

Run `node dev/build-physics-practice-tests.cjs`, then bundled Python `dev/build-physics-practice-pdfs.py`. The Node builder reuses the midterm builder's exported data/math renderer, writes 27 full HTML solution keys, the coverage manifest and directory page. The PDF builder embeds installed Times New Roman, composes 27 individual PDFs (29 pages total), and creates 4 combined PDF bundles with bookmarks and clickable solution links. Preview JPEGs are rendered from each first page with pdftoppm at 1400px, then reduced to 425 × 700. Keep these previews with the PDFs. `midterm-2` and the catalog expose the new directory. Catalog generation has unrelated historical drift; only the new practice entry was merged into the existing generated catalog.

Validation: `node dev/check-physics-practice-tests.cjs`, bundled Python `dev/check-physics-practice-pdfs.py`, and the existing midterm/course checks. PDF checks require every source crop, legal size, image bounds, nonempty question pages, complete numbering and bundle page counts. All pages were visually reviewed via contact sheets plus full-size samples. Browser checks cover directory navigation, PDF/solution links and rendered mathematics. Original textbook solution bytes stay behind the existing signed-in viewer.


## Physics RC lab (October 30, 2026)

`phys210/lab6.html` prepares Experiment 6 from the revised D2L lab schedule and manual L6-1–L6-4. The report-style page includes original vector circuit diagrams, three component readings and six sets of LoggerPro A/B/C fit readings. `lab6-math.js` calculates time constants, probe loading, inferred input resistance and equivalent capacitances in µF/MΩ/s. Reading uncertainty uses the manual's last-displayed-digit fallback and is explicitly provisional; meter specifications and statistical fit uncertainties are not invented. Informal reports omit propagated uncertainties. Calculation logic runs in the browser, separate from the measurement form.

The account adapter reuses the existing private progress store with the separate `__phys210_lab6` namespace, pending patches, owner scoping and offline recovery. No other experiment data are changed. Exports provide printable report/guide views and a JSON readings backup. Actual LoggerPro graphs must be retained separately; generated numerical prose does not claim fit quality or completed objectives.

Checks: `node dev/lab6-test.cjs` and `node dev/lab6-account-test.cjs`; desktop and 390-pixel browser review, all six synthetic runs and reload persistence. Synthetic readings were entered only on localhost.


## Physics Experiment 8 preparation (November 6, 2026)

`phys210/lab8.html` provides the Kirchhoff bench guide, both manual circuit diagrams, blank measurement tables, Cramer-rule examples, uncertainty propagation and KCL/KVL checks. `lab8-downloads/` holds reviewed prep and report documents in Word/PDF plus a ZIP. The report remains a prelab draft with yellow placeholders. Numerical examples are explicitly nominal predictions, not measurements. The full manual and separate simplified handout have different resistor labels and source settings; the page flags this before the wiring steps. Original full handouts remain D2L links. The shared catalog and Physics materials page link to this prep page, with both generators retaining its metadata/navigation.

Verified all relative links/assets through HTTP, section anchors, catalog uniqueness and downloaded document hashes. Browser preview was unavailable because local browser use was disabled.

Experiment 8 navigation: the home overview now shows a direct prep card when PHYS 210 is in the active semester, and the PHYS 210 course view shows the same card above its older featured labs on every tab. The workspace script URL is versioned to refresh cached navigation.

Simplified data entry: `PHYS210-Experiment8-Data.xlsx` contains one Measurements sheet with blank readings and uncertainty fields for the two manual circuits. Home, PHYS 210 and the Experiment 8 page expose a direct Excel download; it is also included in the prep ZIP.

Experiment 8 Excel uncertainties now calculate from the readings after choosing the actual meter. Explicit fixed-range presets: Fluke 177 at 600 Ω / 6 V DC, or Fluke 45 medium rate at 3 kΩ / 30 V DC with one-year accuracy. Formulas use absolute signed voltage, preserve blank readings, reject invalid resistance and flag out-of-range readings. Verified both presets on every formula row plus zero, negative, blank and range cases; all test readings removed. Sources: manual appendix pp. 62–64 and 70–72. Meter choice remains unselected because the actual model is unconfirmed.

Experiment 8 Circuit 1 results: lab8.html and the workspace feature now lead to completed Excel, Word and PDF files. Original photographed readings are retained; R1/R3 sign interpretation is explicitly conditional. Both junctions pass; R2 comparison and the left–middle loop fail their stated limits. Circuit 2 is omitted from the current results.

## Color Link (November 25, 2026)

`games/color-link/` recreates the second game in the season 3 finale of The Devil’s Plan. It is linked from Take a Break and the mobile workspace tools. The game provides a computer opponent, same-device two-player play, optional 3-minute placement / 5-minute proof clocks, and first-to-three matches. Progress and absolute timer deadlines save in the browser under `tesselate-color-link-v1`; no account or cloud storage is used.

The opening move places one piece, later moves place two different colours from the shared 14-pair pool. An impossibility challenge returns the board to the previous player, who must add missing mates and draw separate orthogonal paths of at least six squares, including endpoints, for every pair. Fixed X/Y pieces also need paths. Five original 7×7 board layouts rotate each round; they are explicitly not represented as exact TV layouts. The previous loser chooses the next starter.

`engine.mjs` contains the rules, independent proof validation, deadline expiry, and a bounded path solver. `worker.mjs` runs computer decisions off the UI thread. Search exhaustion is reported as unknown, never as proof of impossibility. The computer can issue a mistaken challenge and concedes if it cannot construct a complete proof within its search budget. Its proof must pass the same validator used for the human player. Drawing supports mouse/touch dragging, cell-by-cell clicks, and keyboard activation; added proof mates can be repositioned. Current-turn placements can be undone before confirmation.

Run `node --test dev/color-link-test.mjs`. Checks cover legal placement, challenges, minimum lengths, invalid/overlapping routes, solver limits and impossible positions, all board templates, computer moves, score transitions, and persisted timers. Browser checks covered proof rejection/acceptance, computer placement and proofs, round transitions, saved reloads, and a 390px viewport.


## Games room

`games/` collects the three season 3 finale adaptations: Card Janggi, Color Link, and Equation Traffic Light. The desktop Take a Break navigation and mobile tools link to this hub. All games are buildless static pages with no server, sign-in, or cloud state.

`games/card-janggi/` provides computer and same-device two-player matches, best of three, secret card ordering, immediate replanning at the end of each player's sequence, optional 90-second move clocks, and opponent-selected moves after a timeout. The broadcast turn/victory rules are retained, but the 5 × 5 board, opening placement, and five movement diagrams are original recreations, clearly labelled. Card planning is untimed. The computer sees only the opponent's current exposed card; its search input excludes the opponent's future sequence. Local planning uses a handoff curtain, including on reload. Progress saves under `tesselate-card-janggi-v1`.

`games/equation-traffic-light/` provides generated solo puzzles and local two-player duels. Secret equations have nine cells, are checked with exact rational arithmetic, and support +, −, ×, ÷, = and powers. Guesses need not balance. Duplicate scoring consumes exact matches first, then misplaced matches. Duel clues and results stay hidden until both submissions are locked; same-round solves tie. Optional five-minute guess clocks skip clues on timeout. Secret creation is untimed; all equations are new. Progress saves under `tesselate-equation-traffic-light-v1`. Local play restores behind a privacy curtain. Clocks use absolute deadlines and continue in background tabs.

Each game records the source transcript and adaptation details in its rules. These are independent fan games with no show results. Browser saves are separate from the study workspace's backups and online storage. Private handoffs are for shared-device play, not an account/security boundary.

Run the game rule checks with `node --test dev/card-janggi-test.mjs dev/equation-traffic-light-test.mjs dev/color-link-test.mjs`. The 30 tests cover moves/captures/wins, four-versus-five opening sequences, replanning order, computer information boundaries, exact arithmetic, clue multiplicity, generated equation validity, simultaneous duel results, and clocks. Browser QA covers desktop/mobile layouts, local handoffs, private reload, computer replies, round scoring, invalid text, and save/resume.


## CK 3 Physics question map (November 25, 2026)

`phys210/ck3.html` maps the November 23 D2L hints to 14 homework and 11 tutorial questions, followed by 12 additional textbook questions. It uses the November 24 rescheduled date (December 1, 9:00–9:50), preserves the announcement’s ambiguity about the number of questions, and distinguishes model alternatives from required circuit topics. Source-specific numbers are matched to Young & Freedman 15e; repeated homework/textbook questions are counted once. Existing course explanations are reused; textbook follow-ups have question crops and method cues, not full solutions.

Edit `dev/physics-ck3-content.cjs` and run `node dev/build-physics-ck3.cjs`, then `node dev/build-workspace-catalog.cjs` and `node dev/build-learning-paths.cjs`. The question-image manifest preserves page numbers and normalized crop rectangles. Checkbox progress saves locally under `tesselate-physics-ck3-v1`. Topic/search/progress filters apply to both banks. Hash links open the correct question and clear incompatible filters. Printing retains the current visible/open state. The map is featured on the workspace home and Physics course page.


## CK 3 PDF-style practice quiz (November 30, 2026)

`phys210/ck3-quiz.html` contains the 39 questions from the CK3 practice PDFs, grouped by the instructor’s five hints with PDF question numbers retained, with the same vector diagrams and full worked solutions behind native reveal controls. It assumes Formula Package 2 v2 is available. RC notes use Qi and Qf to distinguish initial and final charge. The two matching PDFs are in `phys210/ck3-quiz-downloads/`.

Edit `dev/physics-ck3-quiz.json`, `dev/physics-ck3-quiz-guide.html`, and the quiz CSS/JS, then run `node dev/build-physics-ck3-quiz.cjs`. The SVGs are in `phys210/ck3-quiz-diagrams/`. Hint/progress filters and direct Q-number links preserve PDF numbering. Notes and checkmarks save under `tesselate-physics-ck3-quiz-v1` in this browser only; solutions always start hidden. Reveals work without JavaScript. The workspace, learning path, and CK3 map link to this quiz.

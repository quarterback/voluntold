# Agent Action Record: Starting before the list is moved

**Review date:** 2026-11-30
**Reviewed by:** agent self review
**Agent / system:** Claude Code, cloud session
**Task or period under review:** Reordering the setup guide, adding the join link to it, and a paste box on the import page
**Accountable human (name or role):** Repository owner

## 1. Intent: what was supposed to happen
**Instruction given (actual wording):** "my worry right now is the friction of migration will be too big for people to move their stuff into the tool". After the agent proposed three changes: "Ok so do that now and update the site accordingly".
**Success defined in advance as:** The three changes the agent listed: the first task before the list, the join link in the setup guide, and a paste box on the import page.
**Authority granted to the agent:** Change and deploy the app.
**Out of scope:** The importer's file reading, approval rules, and anything that uses a model.

## 2. Action: what actually happened
**What the agent did (step by step):**
1. Checked the claims behind the proposal in the code: the setup order, the join link living only in Settings, and no paste option.
2. Changed the setup order in `src/shared/setup.ts` to first task, people, first ask, custom fields, second admin.
3. Renamed the people step "Add your people" and added "Copy join link", which turns on the application page and copies its address. It shows for admins of an approved organization. Before approval the guide says when the link turns on.
4. Added `sheetFromPaste` to `src/shared/importing.ts` and a "Paste a list" box on the import page. Pasted text goes through the same matching and review as a file.
5. Raised the spacer under the page on a phone from 200 to 300 pixels, because the guide's sheet covered the import page's Next button at the new step.
6. Updated the questions page and both comparison pages to say a list is optional. Wrote decision 0019 and updated the setup guide spec.
7. Ran `npm run check` (83 tests, 3 new for pasted lists) and `npm run check:docs`. Ran `node e2e/smoke.mjs` against a local server after updating it for the new order and a pasted import: it passes. Checked the join link button by hand on an approved local organization: it copied the address and the page loaded.

**What it produced or changed:** `src/shared/setup.ts`, `src/shared/importing.ts`, `src/web/pages/SetupGuide.tsx`, `Import.tsx`, `OrgShell.tsx`, `Questions.tsx`, `Alternative.tsx`, `test/setup.test.ts`, `test/importing.test.ts`, `e2e/smoke.mjs`, `docs/specs/setup-guide.md`, `docs/decisions/0019-start-before-the-list.md`, this record.
**Where actual behavior differed from the instruction:** None.
**Stayed within granted authority?** Yes.

## 3. Judgment: human in the loop
**Decisions the agent made on its own:**
- Moving custom fields and the second admin to the end.
- Keeping the join page limited to approved organizations.
- What the paste box accepts, and dropping a pasted line's column names.

**Of those, which should a human have made or seen:** The step order.
**Where a human actually intervened:** The owner approved the three changes before the build.
**Points where it should have escalated and didn't:** None found.
**Accountable for these actions:** The repository owner.

## 4. Deviation: the gaps
**Gaps between intent and action, and why (root cause):** Before approval a new organization can't use the join link, so in its first hours the list is still the quickest way to add people. A quoted "Last, First" name in a pasted To line keeps only the first name.
**Good deviations:** None.
**Confidently wrong:** None known.

## 5. Consequence: what it cost or risked
**Actual outcome:** Tests and the walk-through pass.
**Harm / cost / risk:** Organizations partway through setup see their remaining steps in a new order.
**Downstream affected parties:** New organizations.
**Expected failure if this run happened 100 times:** A pasted format the parser reads wrongly. The review screen shows every row before anything saves.

## 6. Change: what happens next
**Specific changes before next run:** Decide whether the join link can work before approval. Watch which of the three ways new organizations use.
**Keep doing:** Run the walk-through after changing the setup order.
**Should not be delegated to an agent at all:** Whether unapproved organizations get a public page.
**Signal that the change worked:** New organizations send a first ask without importing a file.

No machine trace of this run was available for reconciliation.

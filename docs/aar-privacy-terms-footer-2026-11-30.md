# Agent Action Record: Privacy policy, terms and a footer

**Review date:** 2026-11-30
**Reviewed by:** agent self review
**Agent / system:** Claude Code, cloud session
**Task or period under review:** Adding /privacy, /terms and a shared footer to the public pages
**Accountable human (name or role):** Repository owner

## 1. Intent: what was supposed to happen
**Instruction given (actual wording):** "And add a privacy policy and orher things in the footer as linked pages"
**Success defined in advance as:** Not defined in advance. The agent took it as: a privacy policy, the other pages a visitor expects in a footer, and footer links to them on every public page.
**Authority granted to the agent:** Change and deploy the app.
**Out of scope:** Changing what the product collects.

## 2. Action: what actually happened
**What the agent did (step by step):**
1. Checked what the policy would say against the code and the production settings: one sign-in cookie and no analytics; sign-in codes stored hashed and expiring in 10 minutes; internet addresses used for rate limits; Cloudflare for hosting and the database; Resend for email; no model key set in production, so imports send nothing to a model; deleting an organization deletes its rows in every table; unsubscribe links and the stop control on a person's page; the 18 or older confirmations.
2. Wrote `src/web/pages/Legal.tsx` with the privacy policy and the terms, at /privacy and /terms.
3. Wrote `src/web/SiteFooter.tsx` with Questions, Privacy, Terms and Contact, and put it on the home page, the comparison pages, the questions page and both new pages.
4. Linked the privacy policy from the public join form.
5. Ran `npm run check` (83 tests) and `npm run check:docs`, and viewed the pages at desktop and phone widths.

**What it produced or changed:** `src/web/pages/Legal.tsx`, `src/web/SiteFooter.tsx`, `App.tsx`, `Home.tsx`, `Alternative.tsx`, `Questions.tsx`, `src/worker/routes/membership.ts`, `scripts/check-docs.mjs`, this record.
**Where actual behavior differed from the instruction:** None.
**Stayed within granted authority?** Yes.

## 3. Judgment: human in the loop
**Decisions the agent made on its own:**
- Which pages count as "other things": terms, and a contact link. Questions already existed.
- Every commitment in the two pages, including emailing admins before a significant change and giving notice before closing an organization.
- Naming Vloora as the operator, with no legal entity, address or governing law, because the agent doesn't know them.

**Of those, which should a human have made or seen:** All of them. These pages make promises in the owner's name.
**Where a human actually intervened:** None during the build.
**Points where it should have escalated and didn't:** None found. The reply to the owner lists what needs his review.
**Accountable for these actions:** The repository owner.

## 4. Deviation: the gaps
**Gaps between intent and action, and why (root cause):** No lawyer has read these pages. They leave out the operator's legal name, a postal address and the governing law.
**Good deviations:** None.
**Confidently wrong:** None known.

## 5. Consequence: what it cost or risked
**Actual outcome:** Checks pass. Each statement was true of the code and production settings on November 30, 2026.
**Harm / cost / risk:** The policy says no information goes to an AI model. Setting a model key in production would make that false.
**Downstream affected parties:** Organizations and the people on their lists.
**Expected failure if this run happened 100 times:** A policy that describes a feature the production settings have turned off, or misses one they have turned on.

## 6. Change: what happens next
**Specific changes before next run:** The owner reads both pages and adds the legal name and governing law. Any change to what is collected or who handles it updates `Legal.tsx` in the same pull request.
**Keep doing:** Check each policy statement against the code and the live settings.
**Should not be delegated to an agent at all:** Approving legal commitments.
**Signal that the change worked:** A person on a list can find out what is kept about them and how to stop email.

No machine trace of this run was available for reconciliation.

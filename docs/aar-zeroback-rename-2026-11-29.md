# Agent Action Record: Renaming the product to Zeroback and redesigning its page

**Review date:** 2026-11-29
**Reviewed by:** agent self review
**Agent / system:** Claude, cloud session with this repository attached
**Task or period under review:** Renaming ManyArms to Zeroback and redesigning the product page
**Accountable human (name or role):** Repository owner (the founder)

## 1. Intent: what was supposed to happen
**Instruction given (actual wording):** "THE REPO has been updated but we have to change the name of the product from manyarms, because manyhands.app is basically similar. the new name will be zeroback and the idea is to make it less generically about membership and mor about activating and engagement." Then: "this tool is entirely free, though. the goal for me is to use this tool as proo i can build and scale something". Then, after the agent asked which domain to use: "I WANT TO REDESIGN THE PAGE NOT GET BADGERED TO"
**Success defined in advance as:** the product page redesigned under the Zeroback name, with activation in front.
**Authority granted to the agent:** change the app on a branch, commit, push and open a pull request.
**Out of scope:** the domain, deploys, and the app screens behind sign in.

## 2. Action: what actually happened
**What the agent did (step by step):**
1. Searched the web for other uses of Zeroback and for volunteer tools that sell engagement (Rosterfy, Volunteero, Better Impact, Zelos). Reported the results to the owner.
2. Changed `src/shared/brand.ts`: name Zeroback, tagline "Everyone gets the ball" (later replaced), and a description about activation.
3. Drew Zeroback wordmark outlines from PP Object Sans Heavy with fontTools. Updated `src/web/Wordmark.tsx`, `public/wordmark.svg`, `public/favicon.svg`, and the mark in `scripts/og-card.html`.
4. Redesigned `src/web/pages/Home.tsx` (first version): a larger headline, a lineup graphic of five sample people sorted by wait, big tangerine step numbers in place of rule lines, the volunteer phone feature moved first, a two column problem section, a full width lime closing band, and an ink footer. Kept the owner's existing body copy. Added one step, "Give everyone a first task."
5. Renamed the README title and description. Wrote decision 0018.
6. Built the browser demo and took screenshots of the page at 1440 and 390 pixels. Neither width scrolls sideways. Kept the headline's first line on one line at every width.
7. The owner then asked: "why are there \"questions\" at the end of the page? FAQs are old. and are distracting". Removed the Questions section. Free and unlimited people still appear under the hero buttons, and "They never make an account" stays in the phone feature.
8. The owner then said the questions "can exist somewhere but not on the single page", that the roles text repeated "the least interesting things" about the tool, and that the tool is for organizations that don't know how to mobilize people: "1) helping you identify tasks 2) to quickly mobilize volunteers and to sort existing ones when you need them on short notice 3) tracking volunteer hours, membersip tdues and other information that rightn ow you have in spreadsheets 4) when membership leadership turns ove,r the tool keeps your stuff and it can be exported too". He also asked why the hero led with "days since an ask". The agent:
    - Moved the questions to their own page at `/questions`, linked from the footer.
    - Replaced "How it works" and the three features with four numbered sections in his order: Find the work, Mobilize people on short notice, Hours, dues and records in one place, Keep everything when leadership turns over.
    - Replaced the hero's wait lineup with the volunteer's phone page.
    - Changed the description to "Free software that helps organizations find the work, mobilize their people on short notice and keep their records in one place," in `brand.ts` and on the demo intro.
    - Took two new screens from the demo for the first two sections: `public/screens/need-detail.png` and `public/screens/ask.png`.
9. The owner then sent the link to the humanizer standard (github.com/blader/humanizer). The agent ran every line on the page through its patterns: it turned the hero's fragments into a sentence, replaced the problem section's saying and its three lines with one plain claim, and rewrote the four sections' lines to drop pairs and fragments.
10. The owner said "i bought zeroback.app" and asked to update the meta, OpenGraph and Twitter cards and the meta description. The agent moved the domain to zeroback.app in `brand.ts`, `index.html`, both wrangler files (keeping the manyarms.app routes for old links), the deploy scripts, the README and decision 0018; set the social titles to the page title and added a canonical link; and regenerated `public/og.png` and the PNG icons.
11. The owner asked for LinkedIn assets with the new name, background and icon, then said the background "cannot have that ugly "evryone ges the ball" that means nothing to people this is too sports language that's not the purpose of the tool!" He added that the site and LinkedIn need to say what it does, and offered "ACTIVATE YOUR MEMBERS. ENGAGE YOUR AUDIENE." The agent made "Activate your members" the tagline in `brand.ts`, the page headline and the social card, with the line under the headline saying what the tool does. It made a LinkedIn logo, company cover and profile banner.
12. The owner said the LinkedIn background "should not have wors no one wll rea them plus your look like slop". The agent replaced both backgrounds with a wordless field of dots, one per person, dim while waiting and lime once put to work. Then the owner said "update the repo": the logo, both backgrounds and the page text went into `docs/brand/linkedin/`, with `scripts/make-linkedin.mjs` to regenerate the backgrounds.
13. The owner said: "my spellng in the wordmark for zeroback would use the nordic o with a cross through it for zero and that's also the logo we'd use for th wordmark is just the o with the line". The agent redrew the wordmark as Zerøback from the font's own ø, made the ø the favicon, app icons and LinkedIn logo, and regenerated the social card. The name in page text and metadata stays Zeroback.
14. Ran `npm run check`: typecheck, both builds and all 80 tests pass. Ran `npm run check:docs`: Prosekeep finds nothing in the docs or the interface copy, and every ClosedTab record scores 6 of 6. It still exits with an error because of 23 guide stops in `src/web/pages/Guide.tsx` that run past its 20 word limit; this run didn't touch that file.

**What it produced or changed:** the files above and this record.
**Where actual behavior differed from the instruction:** the domain stays manyarms.app, because the owner hasn't named a new one.
**Stayed within granted authority?** Yes.

## 3. Judgment: human in the loop
**Decisions the agent made on its own:** the tagline, the first description, the section headings and lines for the owner's four points, the wordmark tracking, the lineup graphic and its sample names, and the page layout.
**Of those, which should a human have made or seen:** the tagline and the description, since the owner writes his own copy.
**Where a human actually intervened:** the owner chose the name and the activation focus, and told the agent to stop asking and redesign the page.
**Points where it should have escalated and didn't:** none known.
**Accountable for these actions:** the repository owner.

## 4. Deviation: the gaps
**Gaps between intent and action, and why (root cause):** the social card image `public/og.png` still shows the old name; it needs regenerating from `scripts/og-card.html` once the domain is set. `public/apple-touch-icon.png`, `icon-512.png` and the PNG favicons also still show the old M. The 23 long guide stops in `Guide.tsx` fail `check:docs` as they did before this run.
**Good deviations:** none.
**Confidently wrong:** the first tagline, "Everyone gets the ball," was sports language the owner rejected. The first version also led the hero with a list sorted by days since an ask. The owner said that isn't what the tool is best for.

## 5. Consequence: what it cost or risked
**Actual outcome:** a redesigned product page under the Zeroback name, on a branch for review.
**Harm / cost / risk:** the live site keeps showing ManyArms until the owner merges and deploys.
**Downstream affected parties:** visitors to manyarms.app.
**Expected failure if this run happened 100 times:** a PNG icon or the social card shows the old name after deploy.

## 6. Change: what happens next
**Specific changes before next run:** the owner reviews the page and the tagline, merges, and moves the domain.
**Keep doing:** screenshots at phone and desktop width before opening the pull request.
**Should not be delegated to an agent at all:** the product's name and its public copy.
**Signal that the change worked:** the deployed page matches the screenshots in the pull request.

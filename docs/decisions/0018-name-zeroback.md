# 0018. The product is called Zeroback

Date: 2026-11-29

Status: Accepted. The owner chose the name and the shift toward activation. The agent chose the tagline, the wordmark and the page design, for the owner to review.

## Context

On November 28 the owner decided to drop ManyArms because it is too close to Many Hands (manyhands.app), a volunteer task organizer. On November 29 he chose Zeroback and said the name "is to make it less generically about membership and more about activating and engagement." He added that the tool is free and that its job for him is to show he can build and scale something. A web search that day found no volunteer or membership software called Zeroback. zeroback.com is parked for sale. A LinkedIn company page and social accounts use the name; their business could not be read. It was not a trademark search.

## Decision

- **Owner:** the product is Zeroback.
- **Owner:** the tagline is "Activate your members," from the owner's own example. The line under it says what the tool does: "Zeroback is free software that helps organizations find the work, mobilize their people on short notice and keep their records in one place." A first tagline, "Everyone gets the ball," was dropped on November 29 after the owner said it was sports language that means nothing to people.
- **Agent:** the description is "Free software that gets every volunteer and member into real work, starting with whoever has waited longest."
- **Owner:** the wordmark spells it Zerøback, with the Nordic slashed o for the zero, and the logo is the ø on its own. The name in text stays Zeroback.
- **Agent:** the wordmark is drawn from PP Object Sans Heavy, already in `public/fonts`, with -0.02em tracking. The favicon, app icons and LinkedIn logo are the ø, lime on ink.
- **Agent:** the product page leads with activation: the hero shows who gets asked next, and "How it works" adds a step for first tasks. The roster and roles features stay, after the volunteer's phone page.
- **Owner:** bought zeroback.app on November 29, 2026.
- **Agent:** zeroback.app is the product and demo.zeroback.app the demo. manyarms.app and demo.manyarms.app stay routed so old links work. The D1 database keeps the name manyarms.

## Consequences

- The owner verifies zeroback.app as a sending domain in Resend and sets `EMAIL_FROM` to an address on it.
- A trademark search should happen before launch spending.

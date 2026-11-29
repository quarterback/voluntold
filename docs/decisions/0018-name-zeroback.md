# 0018. The product is called Zeroback

Date: 2026-11-29

Status: Accepted. The owner chose the name and the shift toward activation. The agent chose the tagline, the wordmark and the page design, for the owner to review.

## Context

On November 28 the owner decided to drop ManyArms because it is too close to Many Hands (manyhands.app), a volunteer task organizer. On November 29 he chose Zeroback and said the name "is to make it less generically about membership and more about activating and engagement." He added that the tool is free and that its job for him is to show he can build and scale something. A web search that day found no volunteer or membership software called Zeroback. zeroback.com is parked for sale. A LinkedIn company page and social accounts use the name; their business could not be read. It was not a trademark search.

## Decision

- **Owner:** the product is Zeroback.
- **Agent:** the tagline is "Everyone gets the ball." A zero back formation empties the backfield so every player is an eligible receiver, which matches asking everyone on the list, starting with whoever has waited longest.
- **Agent:** the description is "Free software that gets every volunteer and member into real work, starting with whoever has waited longest."
- **Agent:** the wordmark is drawn from PP Object Sans Heavy, already in `public/fonts`, with -0.02em tracking. The favicon is the Z, lime on ink.
- **Agent:** the product page leads with activation: the hero shows who gets asked next, and "How it works" adds a step for first tasks. The roster and roles features stay, after the volunteer's phone page.
- **Agent:** the domain stays manyarms.app in `brand.ts`, `wrangler.toml`, the deploy scripts and the social tags until the owner moves the product to a new domain.

## Consequences

- When the owner picks a domain, update `BRAND.domain`, the routes in `wrangler.toml` and `wrangler.browser-demo.toml`, the deploy scripts, the absolute URLs in `index.html`, and the README, then regenerate `public/og.png` from `scripts/og-card.html`.
- A trademark search should happen before launch spending.

# Proposal: offset list hook with paginator and load-more

Status: proposal, for owner review (sj). Not built. Platform addition, not a product copy.

## Why

Lists in products use offset-limit by default (m3-server CONVENTIONS.md, pagination section). The UI needs one shared way to drive that: page state, the fetch, reset on filter or sort change, and two ways to show more rows. Products should not write their own.

## Outcome

A product list can show its rows in either of two ways, chosen per screen:

- **Paginator:** page numbers at the bottom. Good for B2B lists where users go back to a page, share a page, or need a total.
- **Load more:** rows append as the user scrolls, with a button fallback. Good for feeds and long lists where position matters less than continuity.

Both drive the same `limit` and `offset` parameters, so the server does not change between them.

## Shape

- One hook owns the state: `limit`, `offset`, the current rows, loading and error, and whether more rows exist. It resets to the first page whenever a filter or sort value changes.
- A paginator component is bound to that state. It reuses the existing page-number control in `components/ui/pagination.tsx`.
- A load-more component is bound to the same state. It fires the next fetch when its sentinel is visible, and also shows a button.

## Data states the brief must cover

- zero rows, with and without active filters (different copy)
- one page or fewer rows than `limit`
- a total that the server does not send (the paginator then shows next and previous only)
- error on the first page, and error on a later page (keep the rows already shown)
- loading the first page, and loading the next page

## Interaction

- Changing a filter or sort goes back to the first page.
- The paginator keeps the current page when the window is resized.
- Load more keeps the scroll position and never re-fetches rows already shown.

## Not in scope

- Keyset (cursor) lists. A product builds that per endpoint when it needs it.
- Server changes. The server contract is `limit` and `offset`.

## Decided

- Default mode for a new list is the paginator (decided by the user). Load more stays available as an opt-in per screen.

## Open for the owner

- Does the total count come from the server by default, or only when a screen asks for it?

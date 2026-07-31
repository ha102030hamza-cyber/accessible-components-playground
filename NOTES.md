# NOTES.md — gaps vs. shadcn/ui

I installed `shadcn/ui`'s `dialog` and `tabs` components (which wrap Radix
primitives) and read the generated source to compare against the from-scratch
versions in this `playground/`. Four concrete gaps stood out:

## 1. No portal rendering for the Modal

`shadcn/ui`'s dialog renders through `@radix-ui/react-dialog`, which mounts
the overlay and content in a React portal attached to `document.body`. My
`Modal.tsx` renders inline in the component tree instead.

This matters because a modal nested inside a parent with `overflow: hidden`,
`transform`, or a lower `z-index` stacking context can get clipped or buried
behind other elements. A portal escapes that ancestor entirely. It's fine for
this playground since the demo has no such ancestors, but it's a real gap for
production use inside, say, a scrollable card or a component with a CSS
`transform` applied (transforms create a new stacking context that traps
`position: fixed` children).

## 2. Body scroll-lock is naive

My scroll lock just toggles `document.body.style.overflow = "hidden"`. Radix's
implementation additionally:

- Compensates for the scrollbar disappearing by adding right-padding equal to
  the scrollbar width, so the page doesn't visibly shift/reflow when the
  modal opens.
- Handles nested/stacked dialogs — if a second dialog opens on top of the
  first, the lock has to survive both closing before it's released, instead
  of naively restoring on the first `onClose`.
- Locks touch-scroll on iOS Safari separately, since `overflow: hidden` on
  `body` alone doesn't reliably stop scroll on iOS.

## 3. Roving tabindex edge cases in Tabs

My `Tabs.tsx` implements the core roving `tabindex` pattern (only the active
tab is in the tab order, arrow keys move both focus and selection). What it
doesn't handle that Radix's tabs does:

- **Disabled tabs**: Radix skips disabled tabs when computing the next index
  on arrow-key navigation. Mine has no concept of a disabled tab, so a
  disabled item would still receive focus.
- **`orientation="vertical"`**: Radix tabs support switching Left/Right for
  Up/Down when the tablist is laid out vertically, driven by an
  `aria-orientation` prop. Mine is hardcoded to horizontal Left/Right only.
- **Manual vs. automatic activation**: Radix supports an `activationMode`
  prop so arrow-key focus can move without immediately switching the visible
  panel (useful when switching panels is expensive). Mine always activates
  on focus/arrow-move (automatic activation only).

## 4. Focus-trap robustness in the Modal

My focus trap collects focusable elements once via `querySelectorAll` and a
manual `offsetParent !== null` visibility check. Radix's `FocusScope` instead:

- Re-scans focusable elements dynamically whenever the DOM inside the trap
  changes (e.g., content that loads async or a form field that becomes
  enabled), rather than only at open/keydown time.
- Falls back to focusing the dialog container itself (via a hidden, focusable
  sentinel) when there are zero focusable children, guaranteeing focus never
  escapes to `<body>` — mine returns early and simply prevents default in
  that case without giving focus anywhere.

## Takeaway

The ARIA roles/states/keyboard model (roles, `aria-expanded`,
`aria-selected`, `aria-controls`, Escape-to-close, arrow-key roving tabindex)
match the W3C APG patterns and are functionally correct for keyboard-only use.
The gaps above are the kind of edge cases (portals, scrollbar-width
compensation, disabled-item handling, dynamic re-scanning) that a
hand-rolled implementation reasonably misses on a first pass, and that a
maintained library has already hardened through wide real-world use.

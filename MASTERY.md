# Mastery check — JavaScript Project 4 — Pocket Notes

“Nailed it” is a three-gate decision. You must pass **all three** gates; a green automated run alone is not mastery.

## Gate 1 — Automated project checks

From the repository root, run:

```sh
node --test test/mastery.test.mjs
```

Every check must pass without skipping, deleting, or weakening a check.

- [ ] Storage functions round-trip valid notes, recover from missing or malformed data, filter invalid records, and report write failure.
- [ ] The page module imports an explicit .js path and creates notes with id, title, body, and timestamp.
- [ ] Rendering uses safe text properties, shows an empty state, and delegates removal while handling both save paths.

These checks cover selected functional and structural criteria. They do **not** claim to judge visual quality, usability, or accessibility conformance.

## Gate 2 — Applicable manual browser and accessibility checks

- [ ] Add and remove notes, reload between steps, and verify that DOM and localStorage remain in sync.
- [ ] Replace the saved value with malformed JSON and confirm reload recovers without an uncaught error.
- [ ] Using only the keyboard at 200% zoom, operate the form and each generated Remove button and confirm status updates are perceivable.

Record the browser, viewport/zoom, input method, and any assistive technology used.

## Gate 3 — Explain back

Answer all three prompts in your own words. Each answer passes when it is accurate, points to concrete evidence in this project, and explains the reason or trade-off—not merely what a line says. A peer, mentor, or reviewer should ask one follow-up where an answer is unclear and record pass/revise for every prompt.

1. Trace one note from form values to object, JSON, localStorage, parsed state, and safe DOM nodes.
2. Why do load and save handle failures at the storage boundary?
3. What data must never be put in localStorage, and what properties of localStorage create that limit?

## Evidence record

Keep this short record in an issue, pull request, or learning log:

- Commit checked:
- Automated command, date/time, and result:
- Manual check environment and result for each item (or the documented not-applicable reason):
- Explain-back reviewer and pass/revise result for prompts 1–3:
- Help, tools, examples, or references used:
- Remaining limitation or next improvement:

## Honest boundary

This is formative practice, not a certification or proof of independent authorship. The repository owner can edit both code and visible checks, so CI records evidence about one revision rather than guaranteeing mastery. Manual observations and explain-back review remain necessary, and no single project demonstrates complete accessibility or professional readiness.

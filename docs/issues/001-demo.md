# 001 — Build and verify Mesh To Do

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day

## Goal

Validate distributed software work with a usable offline JavaScript task list.

## Requirements

A user can add trimmed tasks, reject blanks, complete and reopen, filter, remove individual tasks, clear completed tasks and reload without losing changes. Treat task text as plain text. Run workflow jobs across three computers.

## Design

One responsive page with a labelled input, keyboard controls, progress, and local storage. Pure task transitions feed a DOM view. Build a portable HTML file containing its scripts and styles.

## Definition of done

- [x] Run failing acceptance checks before implementing.
- [x] Build and test desktop and phone layouts.
- [x] Record the actual Tutti assignments and results.

## Notes

The project brief is in [project-brief.md](../project-brief.md).

The first browser checks failed before the page was built. The final build passed all ten local tests, including two viewport sizes, recovery from invalid storage and keyboard focus after deletion.

Tutti workflow `a96c4e40-645b-4245-bc70-7b7c0037df88` completed three Codex reviews on three separate computers. The Mac verified duplicate identity, one Windows worker verified storage validation, and the other verified keyboard focus. Each supplied a written review. The reviews were separate from runtime tests.

The first Windows worker also ran 47 assertions on the model. The other reported Windows process initialization error `0xC0000142` before executing Node assertions. Its runtime checks are excluded from the pass count.

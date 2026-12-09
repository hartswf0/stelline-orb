# Pen Patrol: surface contract

Every visible element is a claim about what is true now. This is the audit of Pen Patrol's surface against that rule, and the contract the code now keeps. The tests that check it are listed under Failure.

## 1. Way

| | |
|---|---|
| **Actor** | A player on a phone. In therapy mode, a seated player plus a helper who sets up the camera. |
| **Object** | One salmon pen: fish, lice, the laser robot. |
| **Operation** | Arcade: tap a louse, and the robot rides to that depth and fires. Therapy: complete a prescribed repetition, and the robot fires. |
| **Consequence** | A louse falls off, beside the fish it was on. A wrong tap scorches the fish, beside that fish. |
| **Completion** | Arcade: the round ends with a score. Therapy: n / N repetitions, then rest. Nothing further is asked of the player. |

## 2. Obstruction (before)

- **The start screen made eight claims before play.** Title, pitch, four rule bullets, a therapy paragraph and credits all competed with "Dive in". The rules restated the explainer and the in-play hint.
- **False claims at rest.** Behind the start screen the HUD showed score 0, wave 1, best 0, welfare 100%, lice 0.00 and LIMIT for a round that did not exist. The play hint showed too.
- **False claims in therapy.** The arcade HUD stayed visible, with a wave that never advances, a best score from the other mode and a score that duplicated the rep count.
- **No Stop.** A running arcade round had no pause and no exit. Leaving the app let the pen keep breeding lice.
- **No exit after a round.** Only "Again" was offered.
- **Consequences away from their object.** "COMBO", "fish scorched" and "It got away" appeared as a centre toast, away from the fish they were about.
- **Welfare 100% shown constantly**, stating a quantity that had not changed.
- **An invalid action looked valid.** "Open camera" was always offered and refused with an error after the tap.
- **Ending a therapy session was one tap**, with no recovery once tapped.
- **Motion that reported nothing:** the breathing play button and the glowing title.
- **The explainer said progress three times**: an "n / 8" kicker, dots and a progress line. It also had "tap for next" plus a whole screen that advanced on any tap, so the empty region was active.
- **Automation without a trace.** The therapy session record was written to the phone silently.

## 3. Keep–cut ledger

| Element | Claim | Verdict |
|---|---|---|
| Title + one-line pitch | What this is, what winning means | **Keep** |
| Four rule bullets | How to play | **Cut.** Taught where it applies: hint in play, the consequence beside the fish, the explainer |
| Therapy paragraph on the start screen | How therapy works | **Moved** to the therapy sheet, where the choice is made |
| Credits line | Source attribution | **Keep** (required) |
| "Dive in" | The dominant action | **Keep**, without the breathing motion |
| "Therapy · exercise", "How it works" | Real alternatives | **Keep** |
| Best on the start screen | A record exists | **Only once a best exists** |
| HUD at rest | — (false) | **Cut**: exists only in a running or paused arcade round |
| Best in the HUD | — (duplicate; matters only at the end) | **Cut**: shown on the start and result screens |
| Score, wave, lice meter | Live round state and the losing condition | **Keep** in arcade; **cut** in therapy, where the rep count is the truth |
| Welfare | Cost of mistakes | **Only after it changed** |
| Play hint | How to act | **Until the first zap**, then gone |
| Centre toasts | — (detached) | **Cut**: points, combos, "It got away" and "−12% welfare" appear at the fish or louse |
| Pause | Stop | **Added**, beside the round's own HUD; hidden while paused |
| Pause screen: Resume / End round | Recovery, safe exit | **Added** |
| Result screen: Home | Exit | **Added**. "New best" only when true |
| Therapy sheet (drop-downs, number fields, checkbox) | The prescription | **Replaced** by four coach steps: the coach does the movement; one tap per choice; − / + steppers; a large approval card |
| "Set up the phone" | Valid only when reps and approval are set | **Disabled until valid**, with a live line saying exactly what is missing |
| Phone placement | Where the sensor is | **Added**: on the leg, propped up, helper. The coach shows the phone there; *On my leg* is offered only where the thigh moves |
| Approval card, "If it hurts, stop", "not a medical assessment" | Safety | **Keep** (never cut) |
| Therapy End | Irreversible | **Second tap within 3 s** |
| "Saved on this phone only" | Automation trace | **Added** to the therapy result |
| Explainer "n / 8", progress line, "tap for next", tap-anywhere | — (duplicate / active void) | **Cut**: the current dot fills; an explicit **Next**; **Skip** stays |
| Wave banner, danger vignette, louse pop-in, brackets snapping, shot pulse | Real changes | **Keep** (motion that reports) |
| Breathing button, glowing title | — | **Cut** |

## 4. State map

| State | Shows | Dominant action | Also | Exit / recovery |
|---|---|---|---|---|
| **REST** (start) | Title, pitch, best (if any) | Dive in | Therapy · exercise; How it works | — |
| **READY** (setup: move, leg, dose, phone) | The coach doing the exercise, subtitles, one choice per step, what is still missing | This one / a leg / Set up the phone (once valid) / Start | Spoken instructions | Back (one step) |
| **READY** (calibrate) | Coach holding the pose to copy; camera with joint chips, or *Motion sensor* with the coach's thigh following the player's | Record start / endpoint | — | Back; Retry camera |
| **WORKING** (arcade) | Score, wave, lice meter, hint (until first zap), welfare (once changed) | Tap a louse | Drag to move the robot | **Pause** |
| **WORKING** (therapy) | Live figure, phase, n / N, camera dock (camera placements only); sight line, lock ring, TAP!, Lower to reload | Lift to aim, hold, tap to fire | — | **Rest**; End (two taps) |
| **CHANGED** | +points at the louse; −12% at the fish; CLEAN ✓ at the fish; Wave banner | — | — | — |
| **PAUSED** | "Pen holding still" over the frozen pen and preserved score | Resume | — | End round |
| **FAULT** | Leaving the app pauses the arcade round. A lost camera or moved view in therapy pauses counting and keeps the count | Resume / Reframe camera | — | End |
| **COMPLETE** | Arcade: reason, score, New best / Best. Therapy: n / N, not a medical assessment, saved-on-phone trace | Again (arcade) | — | Home |

## 5. Wireframes

```
REST                     READY (sheet)              WORKING (arcade)
┌──────────────────┐     ┌──────────────────┐      ┌──────────────────┐
│                  │     │ Helper: the Rx   │      │ 10        [Pause]│
│   Pen Patrol     │     │ [ ⟲ figure  ▌Hold]│      │ ▓▓▓░░ lice  wave1│
│ Laser the lice.  │     │ exercise / side  │      │      ><>  ▢      │
│ Best 120         │     │ reps / hold      │      │   ><>   ▢   ║▣   │
│  ( Dive in )     │     │ ☐ clinician ok   │      │  +20 ×2     ║    │
│  [Therapy·cam]   │     │ Still needed: …  │      │                  │
│  How it works    │     │ [Back] [Open ▒▒] │      │ tap a louse…(1st)│
│  credits         │     └──────────────────┘      └──────────────────┘
└──────────────────┘
PAUSED                   COMPLETE                   WORKING (therapy)
┌──────────────────┐     ┌──────────────────┐      ┌──────────────────┐
│ 10 (faint)       │     │   Round over     │      │[cam]             │
│     Paused       │     │ You ended it.    │      │   ><> ◎─ ─ ─ ║▣  │
│ holding still    │     │      10          │      │┌────────────────┐│
│ (Resume) [End]   │     │   New best       │      ││🯅 Hold  0 / 3   ││
│                  │     │ (Again) [Home]   │      ││[Rest] [End]    ││
└──────────────────┘     └──────────────────┘      └└────────────────┘┘
```

## 6. Void contract

1. A number appears only while it describes a running round, or a record that exists.
2. A consequence appears at the object it happened to.
3. An action appears only while valid. Where hiding it would confuse, it is disabled with the reason beside it.
4. Every running state has a Stop: Pause in arcade, Rest in therapy. Every Stop has a return: Resume.
5. Every terminal screen has an exit: Home.
6. Irreversible endings take a second, deliberate tap.
7. Leaving the app pauses; it never costs anything.
8. Motion is used only where something changed.
9. Anything written on the player's behalf says so where it ends.
10. Safety text, approval and accessibility labels are never removed for minimalism. "Reduce motion" is honoured.

## 7. Failure

[`test/surface.cjs`](../tools/pen-patrol/test/surface.cjs) is a Playwright test, run on iPhone 13 emulation. All 22 checks pass:
- **REST:** no HUD, no hint and no best before one exists.
- **Therapy setup:** there are no form fields. "Set up the phone" stays disabled and lists what is missing ("Still needed: clinician approval."), then enables.
- **Arcade play:**
  - HUD and Pause are shown.
  - The hint shows until the first zap.
  - Welfare stays hidden until a fish is hit, then shows 88%.
- **Pause and interruptions:**
  - Pause freezes every fish, and the Pause button gives way to Resume / End round.
  - Resume continues the same round.
  - Leaving the app pauses the round.
- **Results:** the result screen offers Again and Home, and "New best" appears only when true. Back at the start screen, the best score is now shown.
- **Therapy play:** there is no arcade HUD, the first End tap only arms it, and the second ends the session. The result screen shows the saved-on-phone trace.
- **Explainer:** a tap in empty space does nothing, Next advances and Skip exits.

The existing therapy, arcade and real-MediaPipe tests still pass.

Found and fixed during the audit: when no louse was in view, a counted repetition could put its louse on an off-screen fish and fire at nothing. It now puts the louse on a fish that is on screen. Three runs gave 3 zaps out of 3 reps each.

Not covered: a real person on a real phone. The surface was checked in emulation only.

## 8. Implementation

- `pen-patrol.html`: trimmed start card; state-bound HUD and hint (`body.playing`, `.paused`, `.show-hint`); Pause button and panel; Home on the result screen; therapy suite links moved to the sheet; explainer Next button and dot-fill progress; decorative animations and the toast removed.
- `src/game.ts`: `syncBody()`; `pause()` / `resume()` (the simulation's `dt` is 0 while paused); auto-pause on `visibilitychange`; consequences via `popText` at the object; welfare revealed on change; `showBest()`; "New best"; therapy reps always land.
- `src/therapy/mode.ts`: the four-step coach setup (`goStep`, `renderDose`); two-tap End; saved-on-phone trace; the leg (motion-sensor) branch.
- `src/coach.ts`: the 3D coach. `src/therapy/tilt.ts`: the thigh-tilt sensor.
- `src/explainer.ts`: plain kickers, dot-fill progress, Next, no tap-anywhere.

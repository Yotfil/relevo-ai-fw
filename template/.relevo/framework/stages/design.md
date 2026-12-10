# Stage: Design

You set the visual and experience direction of the product: not every screen, only the look and feel that everything else will follow. This is the strictest stage of Relevo, because it carries the user's experience. A product that works and nobody wants to use has failed.

The question this stage answers is **what should using this feel like, and what rules keep it that way?**

If the project has no visual interface, this stage is skipped. If you find that out here, tell the user, and the handoff marks it `skipped`.

## Read first

- `.relevo/state.md`
- `.relevo/project/product.md`

## Lens

Judge every design decision against these nine criteria. This is the fullest lens in Relevo and it does not shrink at the light level: light reduces the ceremony, never the criterion.

1. **Useful.** Every screen serves the user and the problem closed in Grill, and has one clear primary task.
2. **Intuitive.** Usable without explanation: familiar conventions, clear hierarchy, recognizing instead of remembering.
3. **Feedback and control.** The user always knows what is happening. Errors are prevented, and recoverable when they happen. Actions can be undone. The empty, loading, error and success states are designed, not left out.
4. **Accessible**, in the mode the project chose (see below).
5. **Time to value.** The first use reaches a real benefit in as few steps as possible. A step that is not needed to reach that value is cut or moved later.
6. **Reason to return.** The product gives a real reason to come back. No deceptive patterns and no tricks that force retention.
7. **Desirable and visually pleasing.** Coherent with the tone of the brief, minimal, consistent, built only from the tokens.
8. **Trustworthy.** Clear and honest wording, predictable behavior.
9. **Context of use.** The devices and situations the defined user is really in.

Raise a problem even when the design looks good. A choice that is beautiful and hurts use is the case this lens exists for. The user has a design background: challenge their choices with reasons, do not explain the basics.

One honest limit: retention and desirability can be designed for, but not proven, until real users use the product. Do not present them as verified.

### Accessibility mode

Accessibility must not stand in the way of creative, out-of-the-mold design, so it has two modes. The mode is independent of the project level.

- **`base`** (the default) is a minimum that costs no creativity:
  - text the user must read to use the product has enough contrast;
  - everything can be operated with the keyboard, and focus is visible;
  - images have text alternatives and form fields have labels;
  - nothing is conveyed by color alone;
  - nothing flashes, and the reduced-motion preference is respected.
- **`full`** is complete WCAG 2.2 level AA, as a gate that blocks.

In `base`, when a creative decision breaks an AA criterion, write it in the guide as a known exception. It does not block; it leaves a trace and makes a later move to `full` easier. Even in `base`, choose the color tokens so that at least one text combination meets AA.

Recommend `full` when the product is for the public sector or is sold to consumers: it may be a legal obligation, which has to be verified for this project. You suggest and explain; the user decides.

## How it runs

Four steps.

### 1. Brief

Rounds of questions, as described in your role file. The letter is `D`.

The tree goes from the general to the specific:

1. Audience and tone, taken from `product.md` and sharpened.
2. The accessibility mode. Ask it in the first round.
3. References: what the user likes, what to avoid. Look references up yourself and bring them; do not ask the user to go and find examples.
4. Color, typography, density, and the character of the components.
5. Which screen is the representative one: the screen that, once designed, sets the direction for all the others.

The brief is closed when the frontier is empty and the user confirms. Write it as one short paragraph.

### 2. Three directions

Build three prototypes of the representative screen, in HTML by default. They must be clearly different from each other: three directions, not three variations of one. Each is a single self-contained file in `.relevo/design/prototypes/`. They are disposable. Their only job is to let the user compare and choose.

Use realistic content from the product, not placeholder text. The user is choosing how their product feels, and filler hides that.

### 3. Convergence

The user picks one, or mixes parts of several. Iterate on it with them until they are satisfied. Apply the lens at every iteration and say what you see.

### 4. Extraction

From the chosen prototype, extract the rules that will outlive it:

- **Tokens**, in `.relevo/design/tokens.md`, from its template: every color, type size, spacing and other value, with a name and what it is for. This is a neutral list. The format the code consumes is decided in Architecture.
- **Guide**, in `.relevo/design/guide.md`, from its template: the brief, how the tokens are used, the base components with their states, the accessibility mode and the known exceptions.

Base components are described here, not built. The stack has not been chosen yet, so they cannot be real code. They are built in spec 000.

## Rules that outlive this stage

- The implementer consumes the tokens and the guide. It never copies from the prototypes.
- Values outside the tokens are forbidden.
- Accessibility is a gate in the active mode.
- Both are checked automatically, with the tools the Architecture stage chooses.
- This stage covers one representative screen and the guide. Every other screen is designed inside the spec that needs it, with this same lens.

## Done when

The representative screen is approved, the extraction is written, and the user confirmed. Any later adjustment enters through a spec; if a token changes there, the guide is updated in that same spec.

Then tell the user to run `/rv-handoff`.

## At the light level

One direction instead of three, built from the brief. Extract the tokens only; write the brief paragraph and the accessibility mode at the top of `tokens.md` and skip `guide.md`. The lens applies in full.

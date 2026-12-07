# 🧬 [cssComponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

[![NPM @cssComponents/cssComponents][npm-badge]](https://www.npmjs.com/package/@csscomponents/csscomponents)
[![Git cssComponents/cssComponents][git-badge]](https://github.com/csscomponents/csscomponents)
[![License: ISC][license-badge]](https://opensource.org/license/isc)

---

`cssComponents` lets you author styles as regular CSS or CSS Modules — the way you already do — then consume them through a fully typed, component-friendly API. Map component props to CSS classNames or variables with compile-time type safety, and ship **zero runtime styling code**.

No new CSS syntax. No build plugins. No dependencies. No style engine running in your app.

```bash
npm install @csscomponents/csscomponents
```

---

## Why?

If you already use CSS Modules, you know how pleasant native CSS is to author: real cascades, nesting, media queries, and editor support, powered by standardized browser technology that's been battle-tested for decades. The only thing missing is the ergonomics — connecting those classes to your component props in a way that's typed and reusable.

CSS-in-JS libraries like `styled-components` and Emotion made component-driven styling mainstream, but they come with real costs: a runtime CSS engine, style injection and re-serialization on every render, larger bundles, hydration mismatches, and friction with server components.

`cssComponents` gives you the best of both worlds. It's a lightweight entry point into component-driven styling:

- ✍️ **Author styles as normal CSS** — global stylesheets or `.module.css`, whatever fits your project
- 🔒 **Type-safe props → CSS classNames or CSS variables** — invalid values are caught at compile time, not in the browser
- ⚡ **Zero runtime cost** — styles are exactly the CSS you wrote. Nothing is generated, injected, or parsed at runtime
- 📦 **Zero dependencies** — the library is TypeScript-first and ships with nothing else
- ♻️ **Reusable by design** — define a typed prop contract once, reuse it across components, themes, and design tokens

There's nothing new to learn. No template-literal DSL, no type-safe CSS syntax to pick up, no class-string utilities to wire into every component. If you can write CSS, you already know `cssComponents` — the library simply maps your existing classes and custom properties to props, and TypeScript takes care of the rest.

It also pairs beautifully with heavier solutions: adopt it for a new project from day one, or introduce it into one corner of an existing codebase alongside whatever you use today, then take it further if you outgrow it.

## Quick start

The library allows you to map two different types of prefixed props that map to different things.

**The prefix prevents collisions with native element attributes**, since every CSS Component must be a valid, styleable HTML or SVG node.

- Props prefixed with `$` map to classNames. These props are defined as booleans that turns the className on or off.
- Props prefixed with `_` map to CSS variables. This prop are defined as a string or number and the passed value will become the value of the specified CSS variable.

These prop prefixes can be used independently or together. Here are three examples showing the separate uses, then a combined use.

### Example #1 - className props using CSS modules

Define your styles in an ordinary CSS Module (or a global stylesheet):

```css
/* Button.module.css */
.button {
  background: blue;
  font-size: 1rem;
  border-radius: 8px;

  &.buttonPrimary {
    background: red;
    font-size: 1.3rem;
  }
}
```

Declare how CSS classNames map to props:

```tsx
// Button.tsx
import { cssComponent } from "@csscomponents/csscomponents";
import styles from "./Button.module.css";

const StyledButton = cssComponent('button', styles.button, {
  $primary: styles.buttonPrimary
});

export function Button(props: React.PropsWithChildren<{
  variant: 'primary' | 'secondary',
}>) {
  return (
    <StyledButton
      $primary={props.variant === 'primary'}
      onClick={() => doSomething()}
      aria-disabled={false}
      type="button"
    >
      {props.children}
    </StyledButton>
  );
}
```

Now consumers get typed, autocompleted props — and under the hood it's just plain CSS with optional classNames.

```tsx
<Button variant="primary">Click me</Button>
/* renders:
  <button
    class="Button_button__x2f Button_buttonPrimary_y8g"
    type="button"
    aria-disabled="false"
    onClick="[Function]"
  >
    Click Me
  </button>
*/
```

### Example #2 - CSS variable props using CSS modules

Define your styles in an ordinary CSS Module (or a global stylesheet):

```css
/* Button.module.css */
.button {
  --btn-bg: #6d4aff;
  --btn-size: 1rem;

  background: var(--btn-bg);
  font-size: var(--btn-size);
  border-radius: 8px;
}
```

Declare how CSS variables map to props:

```tsx
// Button.tsx
import { cssComponent } from "@csscomponents/csscomponents";
import styles from "./Button.module.css";

const StyledButton = cssComponent('button', styles.button, {
  _background: '--btn-bg',
  _fontSize: '--btn-size',
});

export function Button(props: React.PropsWithChildren<{
  variant: 'primary' | 'secondary',
}>) {
  const isPrimary = props.variant === 'primary';

  return (
    <StyledButton
      _background={isPrimary ? 'blue' : 'gray'}
      _fontSize={isPrimary ? '1.3rem' : '1rem'}
      onClick={() => doSomething()}
      aria-disabled={false}
      type="button"
    >
      {props.children}
    </StyledButton>
  );
}
```

Now consumers get typed, autocompleted props — and under the hood it's just plain CSS variables:

```tsx
<Button variant="primary">Click me</Button>
/* renders:
  <button
    class="Button_button__x2f"
    style="--btn-bg:blue;--btn-size:1.3rem"
    type="button"
    aria-disabled="false"
    onClick="[Function]"
  >
    Click Me
  </button>
*/
```

### Example #3 - combining className and CSS variable props

The `$` and `_` prefixes shine together: a boolean toggles a structural *state* (which rule applies), while a variable passes a continuous *value* into that rule.

Define your styles in an ordinary CSS Module:

```css
/* Menu.module.css */
.menu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 12rem;
  background: white;

  /* hidden and inert while closed */
  max-width: 0;
  opacity: 0;
  translate: 0 4px;
  transition: opacity 120ms ease, translate 120ms ease, max-width 120ms ease;

  &.menuOpen {
    max-width: 100vw;
    opacity: 1;
    translate: 0 0;
  }

  &.menuActive {
    outline: 2px solid var(--menu-accent);
  }
}
```

Declare both kinds of props on one component:

```tsx
// Menu.tsx
import { cssComponent } from "@csscomponents/csscomponents";
import styles from "./Menu.module.css";

const StyledMenu = cssComponent('div', styles.menu, {
  $open: styles.menuOpen,      // boolean → className: drives the open/close transition
  $active: styles.menuActive,  // boolean → className: active-item highlight rule
  _accent: '--menu-accent',    // variable → accent color for the active state
});

export function Menu(props: React.PropsWithChildren<{
  open: boolean;
  active: boolean;
  accentColor?: string;
}>) {
  return (
    <StyledMenu
      $open={props.open}
      $active={props.active}
      _accent={props.accentColor ?? 'var(--color-brand)'}
      role="menu"
    >
      {props.children}
    </StyledMenu>
  );
}
```

Both prefixes resolve in a single render — the className toggles the transition, the variable feeds it:

```tsx
<Menu open={isOpen} active={activeItem !== null} accentColor="#6d4aff">
  {/* menu items */}
</Menu>
/* renders:
  <div
    class="Menu_menu__a1b Menu_menuOpen_c3d Menu_menuActive_e5f"
    style="--menu-accent:#6d4aff"
    role="menu"
  >
    …
  </div>
*/
```

Note how the state lives in CSS (the open/closed transition, the active outline) and the value flows in as a variable — no inline `style` merging, no `classnames()` call, no conditional template strings.

## How it compares

Every tool in this space makes different trade-offs. The point of this table is to show where `cssComponents` sits, so you can pick what fits your project — not to crown a winner.

| | `styled-components` / Emotion | Linaria / vanilla-extract | `classnames` | Plain CSS / CSS Modules | **cssComponents** |
|---|---|---|---|---|---|
| Author in regular CSS | ❌ tagged templates | ❌ DSL / TS files | ✅ | ✅ | ✅ |
| Nothing new to learn | ❌ | ❌ new CSS-in-TS syntax | ❌ ad-hoc patterns per component | ✅ | ✅ |
| Type-safe prop mapping | ✅ | ✅ | ❌ ad-hoc per component | ❌ | ✅ |
| CSS variable → prop mapping | ✅ serialized at runtime | ✅ | ❌ classNames only | ❌ manual `style` objects | ✅ typed |
| Runtime style engine | ✅ | ❌ | ❌ (class strings computed at render) | ❌ | ❌ |
| Requires build-tool plugin | ❌ | ✅ | often | often | ❌ |
| Dependencies | many | several | none | none | **none** |
| Works with RSC / SSR edge cases | some rough edges | ✅ | ✅ | ✅ | ✅ |

Runtime CSS-in-JS libraries like `styled-components` and Emotion deliver excellent developer experience and remain a fine choice where their features earn their weight. If you don't need a runtime engine, though, `cssComponents` is an easier place to start.

Tooling-oriented alternatives such as vanilla-extract and Linaria achieve zero-runtime styling by introducing their own type-safe CSS syntax — powerful, but it's another dialect to learn, and it locks your styles into their build pipeline. `cssComponents` keeps you writing the standardized CSS you already know. Similarly, `classnames` and friends solve the conditional-classNames half of the problem, but ad hoc and untyped — `cssComponents` formalizes that same composition into a single reusable prop contract, covering both classNames (`$` prefix) and CSS variables (`_` prefix).

Since `cssComponents` never parses, transforms, or emits CSS, you also sidestep the runtime CSS-in-JS pain points — bundle bloat, insertion order quirks, flash-of-unstyled-content — without adopting a compiler or build plugin at all.

## Features

### Type-safe CSS variable props

Every variable you map becomes a typed prop.

### Works with global CSS and CSS Modules

Use `cssComponent` with a global class or a CSS Module class. Mixed setups, migrations, design systems incrementally moving off CSS-in-JS — nothing to rewrite.

### Zero runtime, truly

What ships is your CSS and a few bytes of glue that sets variables. There is no style registry, no serializer, no dynamic class generation, no `useInsertionEffect`.

### Reusable contracts

A prop contract defined once can be shared, extended, and composed across your component library — one source of truth for your design-token surface.

## FAQ

**Does it work with React Server Components?**
Yes. There's no runtime styling to hydrate or inject, so nothing conflicts with RSC constraints.

**Do I need a specific bundler or plugin?**
No. If your environment already loads CSS (which every React setup does), you're done.

**What happens to unsupported CSS features?**
Nothing special — you wrote the CSS, so whatever your CSS supports works, unchanged.

**Can I use it alongside styled-components or another styling solution?**
Yes. Everything here is plain CSS classes and variables, so it coexists cleanly with whatever you already use — adopt it for one component or one folder and grow from there.

## License

[ISC](https://opensource.org/license/isc)

<!-- badges -->

[npm-badge]: https://img.shields.io/badge/NPM-@cssComponents%2FcssComponents-blue
[git-badge]: https://img.shields.io/badge/Git-cssComponents%2FcssComponents-red
[license-badge]: https://img.shields.io/badge/License-ISC-green

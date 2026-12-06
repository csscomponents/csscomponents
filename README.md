# 🧬 [csscomponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

`csscomponents` lets you author styles as regular CSS or CSS Modules — the way you already do — then consume them through a fully typed, component-friendly API. Map component props to CSS classNames or variables with compile-time type safety, and ship **zero runtime styling code**.

No new CSS syntax. No build plugins. No dependencies. No style engine running in your app.

```bash
npm install @csscomponents/csscomponents
```

---

## Why?

CSS-in-JS libraries like `styled-components` and Emotion made component-driven styling mainstream, but they come with real costs: a runtime CSS engine, style injection and re-serialization on every render, larger bundles, hydration mismatches, and friction with server components.

Meanwhile, plain CSS and CSS Modules are fast and battle-tested — but wiring them to component props is clunky and untyped. You end up using clunky utility libraries to compose classNames or hand-writing `style={{ "--variant": variant }}`, casting away type errors, and losing autocomplete.

`csscomponents` gives you the best of both worlds:

- ✍️ **Author styles as normal CSS** — global stylesheets or `.module.css`, whatever fits your project
- 🔒 **Type-safe props → CSS classNames or CSS variables** — invalid values are caught at compile time, not in the browser
- ⚡ **Zero runtime cost** — styles are exactly the CSS you wrote. Nothing is generated, injected, or parsed at runtime
- 📦 **Zero dependencies** — the library is TypeScript-first and ships with nothing else
- ♻️ **Reusable by design** — define a typed prop contract once, reuse it across components, themes, and design tokens

## Quick start

The library allows you to map two different types of prefixed props that map to different things.

**The prefix prevents collisions with native element attributes**, since every CSS Component must be a valid, styleable HTML or SVG node.

- Props prefixed with `$` map to classNames. These props are defined as booleans that turns the className on or off.
- Props prefixed with `_` map to CSS variables. This prop are defined as a string or number and the passed value will become the value of the specified CSS variable.

These prop prefixes can be used independently or together. Here are two examples showing the separate uses.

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
      $primary={variant === 'primary'}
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
  const isPrimary = variant === 'primary';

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

## How it compares

| | `styled-components` / Emotion | Linaria / vanilla-extract | Plain CSS / CSS Modules | **csscomponents** |
|---|---|---|---|---|
| Author in regular CSS | ❌ tagged templates | ❌ DSL / TS files | ✅ | ✅ |
| Type-safe prop mapping | ✅ | ✅ | ❌ | ✅ |
| Runtime style engine | ✅ (costly) | ❌ | ❌ | ❌ |
| Requires build-tool plugin | ❌ | ✅ | often | ❌ |
| Dependencies | many | several | none | **none** |
| Works with RSC / SSR edge cases | painful | ✅ | ✅ | ✅ |

Because `csscomponents` doesn't parse, transform, or emit CSS, it sidesteps the problems that plague runtime CSS-in-JS — bundle bloat, insertion order bugs, flash-of-unstyled-content, and incompatibility with server components — while being simpler to adopt than zero-runtime compilers that mandate specific build setups.

## Features

### Type-safe CSS variable props

Every variable you map becomes a typed prop. Pass an invalid value and it's a compile error, not a silent bug in production.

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

**Can I migrate from styled-components gradually?**
Yes. Both approaches can coexist while you move components over one at a time.

## License

[ISC](https://opensource.org/license/isc)

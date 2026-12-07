# 🧬 [cssComponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

[<img src="https://img.shields.io/badge/View_the-README-green" style="height: 30px;" alt="View the README" />](../README.md)

## Quick start

The library allows you to map two different types of prefixed props that map to different things.

**The prefix prevents collisions with native element attributes**, since every CSS Component must be a valid, styleable HTML or SVG node.

- Props prefixed with `$` map to classNames. These props are defined as booleans that turns the className on or off.
- Props prefixed with `_` map to CSS variables. This prop are defined as a string or number and the passed value will become the value of the specified CSS variable.

These prop prefixes can be used independently or together. Here are three examples showing the separate uses, then a combined use.

## Example #1 - className props using CSS modules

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

const CssButton = cssComponent('button', styles.button, {
  $primary: styles.buttonPrimary
});

export function Button(props: React.PropsWithChildren<{
  variant: 'primary' | 'secondary',
}>) {
  return (
    <CssButton
      $primary={props.variant === 'primary'}
      onClick={() => doSomething()}
      aria-disabled={false}
      type="button"
    >
      {props.children}
    </CssButton>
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

## Example #2 - CSS variable props using CSS modules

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

const CssButton = cssComponent('button', styles.button, {
  _background: '--btn-bg',
  _fontSize: '--btn-size',
});

export function Button(props: React.PropsWithChildren<{
  variant: 'primary' | 'secondary',
}>) {
  const isPrimary = props.variant === 'primary';

  return (
    <CssButton
      _background={isPrimary ? 'blue' : 'gray'}
      _fontSize={isPrimary ? '1.3rem' : '1rem'}
      onClick={() => doSomething()}
      aria-disabled={false}
      type="button"
    >
      {props.children}
    </CssButton>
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

## Example #3 - combining className and CSS variable props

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

const CssMenu = cssComponent('div', styles.menu, {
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
    <CssMenu
      $open={props.open}
      $active={props.active}
      _accent={props.accentColor ?? 'var(--color-brand)'}
      role="menu"
    >
      {props.children}
    </CssMenu>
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

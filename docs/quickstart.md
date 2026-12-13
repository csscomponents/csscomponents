# 🧬 [cssComponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

[<img src="https://img.shields.io/badge/%E2%97%80-README-green" style="height: 30px;" alt="Back to README" />](../README.md)

## Contents

- [Quick start](#quick-start)
- [Example #1 - a cssComponent with no configuration](#example-1---a-csscomponent-with-no-configuration)
- [Example #2 - className props using CSS modules](#example-2---classname-props-using-css-modules)
- [Example #3 - CSS variable props using CSS modules](#example-3---css-variable-props-using-css-modules)
- [Example #4 - combining className and CSS variable props](#example-4---combining-classname-and-css-variable-props)
- [Example #5 - styling an existing component instead of a tag](#example-5---styling-an-existing-component-instead-of-a-tag)

## Quick start

The library allows you to map two different types of prefixed props that map to different things.

**The prefix prevents collisions with native element attributes**, since every CSS Component must be a valid, styleable HTML node, SVG node, or another component that accepts className (and optionally style object).

- Props prefixed with `$` map to classNames. These props are defined as booleans that turns the className on or off.
- Props prefixed with `_` map to CSS variables. This prop are defined as a string or number and the passed value will become the value of the specified CSS variable.

These prop prefixes can be used independently or together. The following examples show the separate uses, then a combined use.

## Example #1 - a cssComponent with no configuration

Even with no `$` or `_` props at all, `cssComponent` earns its keep as a naming layer: it ties a tag (or component) and a base className together behind a typed, reusable component. You get one place where the element type and the class live, instead of scattering `className={styles.button}` through your JSX.

Define your styles in an ordinary CSS Module (or a global stylesheet):

```css
/* Card.module.css */
.card {
  padding: 1rem;
  border-radius: 12px;
  background: white;
}
```

Create the component with just the tag and the base class:

```tsx
// Card.tsx
import { cssComponent } from "@csscomponents/csscomponents";
import styles from "./Card.module.css";

export const Card = cssComponent('section', styles.card);
```

Consumers use the named abstraction, and the base className is applied automatically — under the hood it's just plain CSS:

```tsx
<Card>Hello</Card>
/* renders:
  <section class="Card_card__x2f">
    Hello
  </section>
*/
```

The same pattern works when the base rule needs variants later — you simply extend the third argument when you need it, without changing any call sites.

## Example #2 - className props using CSS modules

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

## Example #3 - CSS variable props using CSS modules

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

## Example #4 - combining className and CSS variable props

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

## Example #5 - styling an existing component instead of a tag

The first argument doesn't have to be a string tag. Any component that accepts a `className` prop — such as react-router's `Link` — can be passed instead, and the base class (plus any `$` classNames) is merged into the props forwarded to it. Everything from the earlier examples works identically; only the element changes.

Define your styles in an ordinary CSS Module:

```css
/* NavLink.module.css */
.navLink {
  color: inherit;
  text-decoration: none;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;

  &.navLinkActive {
    background: var(--nav-active-bg, #efecff);
    color: #6d4aff;
  }
}
```

Pass `Link` as the tag and declare the active-state className:

```tsx
// NavLink.tsx
import { cssComponent } from "@csscomponents/csscomponents";
import { Link } from "react-router";
import styles from "./NavLink.module.css";

const CssNavLink = cssComponent(Link, styles.navLink, {
  $active: styles.navLinkActive
});

export function NavLink(props: React.PropsWithChildren<{
  to: string;
  active: boolean;
}>) {
  return (
    <CssNavLink
      to={props.to}
      $active={props.active}
      replace={false}
    >
      {props.children}
    </CssNavLink>
  );
}
```

Domain-specific props like `to` and `replace` flow straight through to `Link`, alongside the generated class names:

```tsx
<NavLink to="/dashboard" active={isActive}>Dashboard</NavLink>
/* renders:
  <a
    class="NavLink_navLink__x2f NavLink_navLinkActive_y8g"
    href="/dashboard"
    replace="[false]"
  >
    Dashboard
  </a>
*/
```

Because the styled thing is still a real `Link`, you keep router behavior — client-side navigation, active-link integration, prefetching — while the styling stays in plain CSS. The same works for any component whose props include `className`: design-system primitives, `motion` components, or your own base components.

# 🧬 [cssComponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

[<img src="https://img.shields.io/badge/View_the-Quickstart_%E2%96%B6-forestgreen" style="height: 30px;" alt="View the Quickstart" />](./docs/quickstart.md)
[<img src="https://img.shields.io/badge/How_It-Compares_%E2%96%B6-orange" style="height: 30px;" alt="How it Compares" />](./docs/comparison.md)

[![NPM @cssComponents/cssComponents][npm-badge]](https://www.npmjs.com/package/@csscomponents/csscomponents)
[![Git cssComponents/cssComponents][git-badge]](https://github.com/csscomponents/csscomponents)
[![Size: <1kb unzipped][size-badge]](https://bundlephobia.com/package/%40csscomponents%2Fcsscomponents)
[![License: ISC][license-badge]](https://opensource.org/license/isc)

---

`cssComponents` lets you author styles as regular CSS or CSS Modules — the way you already do — then consume them through a fully typed, component-friendly API. Map component props to CSS classNames or variables with compile-time type safety, and ship **zero runtime styling code**.

No new CSS syntax. No build plugins. No dependencies. No style engine running in your app.

```bash
npm install @csscomponents/csscomponents
```

```tsx
import { cssComponent } from "@csscomponents/csscomponents";
import styles from './Backdrop.module.css';

const CssBackdrop = cssComponent('div', styles.backdrop, {
  _zIndex: '--zIndex',          // variable → z-index height of the backdrop
  $open: styles.backdropOpen,   // boolean → className: drives the open/close transition
});

export function Backdrop({
  open,
  zIndex,
  children,
}: PropsWithChildren<{ open: boolean; zIndex: number; }>) {
  return (
    <CssBackdrop _zIndex={zIndex} $open={open}>
      {children}
    </CssBackdrop>
  )
};

```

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

`cssComponents` is also magnitudes smaller (less than 1kb unzipped) than comparable libraries. [See the comparison](https://bundlephobia.com/package/%40csscomponents%2Fcsscomponents).

## License

[ISC](https://opensource.org/license/isc)

<!-- badges -->

[npm-badge]: https://img.shields.io/badge/NPM-@cssComponents%2FcssComponents-darkslateblue
[git-badge]: https://img.shields.io/badge/Git-cssComponents%2FcssComponents-steelblue
[size-badge]: https://img.shields.io/badge/Size-%3C_1kb_unzipped-olivedrab
[license-badge]: https://img.shields.io/badge/License-ISC-slategray

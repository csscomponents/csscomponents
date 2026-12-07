# 🧬 [cssComponents](https://github.com/csscomponents/csscomponents)

**The ergonomics of CSS-in-JS. The performance of plain CSS.**

[<img src="https://img.shields.io/badge/%E2%97%80-README-green" style="height: 30px;" alt="Back to README" />](../README.md)

## How it compares

Every tool in this space makes different trade-offs. The point of this table is to show where `cssComponents` sits, so you can pick what fits your project — not to crown a winner.

| | **cssComponents** | `styled-components` / Emotion | Linaria / vanilla-extract | `classnames` | Plain CSS / CSS Modules |
|---|---|---|---|---|---|
| Author in regular CSS | ✅ | ❌ tagged templates | ❌ DSL / TS files | ✅ | ✅ |
| Nothing new to learn | ✅ | ❌ | ❌ new CSS-in-TS syntax | ❌ ad-hoc patterns per component | ✅ |
| Type-safe prop mapping | ✅ | ✅ | ✅ | ❌ ad-hoc per component | ❌ |
| CSS variable → prop mapping | ✅ typed | ✅ serialized at runtime | ✅ | ❌ classNames only | ❌ manual `style` objects |
| Runtime-free styling | ✅ | ❌ runtime style engine | ✅ | ✅ class strings computed at render | ✅ |
| No build-tool plugin required | ✅ | ✅ | ❌ plugin required | ⚠️ often needed | ⚠️ often needed |
| Dependencies | **none** | many | several | none | none |
| Works with RSC / SSR edge cases | ✅ | some rough edges | ✅ | ✅ | ✅ |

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

import {
    forwardRef,
    type ComponentPropsWithoutRef,
    type ElementType,
} from "react";
import type {
    ValidateVars,
    CssComponentProps,
    CssComponentNode,
    StylableSource,
} from "./types";
import { splitProps } from "./splitProps";

function composeClassNames(className: string, otherClassNames: string | undefined) {
    return otherClassNames ? `${className} ${otherClassNames}` : className;
}

/**
 * Creates a typed, styleable React component from an HTML/SVG tag, a base
 * className, and a mapping of prefixed props to CSS.
 *
 * The returned component renders the specified tag with the base className
 * applied, and resolves its styled props in a single pass:
 *
 * - `className props` (`$`-prefixed, boolean): when `true`, the mapped
 *   className is added to the element; when `false`, it is omitted.
 * - `variable props` (`_`-prefixed, string | number): the value is set as
 *   the corresponding CSS custom property on the element's inline style.
 *
 * All other props are forwarded to the underlying element, so the component
 * remains a drop-in replacement for the native tag — including event
 * handlers, ARIA attributes, and refs.
 *
 * Because styling resolves to plain classNames and CSS variables, there is
 * no runtime CSS engine: what ships is the CSS you authored and nothing else.
 *
 * @param tag - The HTML or SVG tag to render, e.g. `'button'`, `'div'`, or
 *   `'svg'`. Must be a valid, styleable element name.
 * @param className - The base className applied to every rendered element,
 *   typically an imported CSS Module class or a global class name.
 * @param props - An object mapping prefixed prop names to CSS: `$propName`
 *   keys map booleans to classNames, `_propName` keys map string/number
 *   values to CSS custom properties (e.g. `--btn-bg`). Both kinds may be
 *   mixed freely; the keys and value types are inferred from this object.
 * @returns A forwardRef component accepting the mapped styled props plus all
 *   native attributes of `tag`, with prop names and types fully inferred.
 *
 * @example
 * ```tsx
 * import { cssComponent } from "@csscomponents/csscomponents";
 * import styles from "./Button.module.css";
 *
 * const StyledButton = cssComponent("button", styles.button, {
 *   $primary: styles.buttonPrimary,   // boolean → adds .buttonPrimary
 *   _background: "--btn-bg",          // string  → sets --btn-bg
 * });
 *
 * <StyledButton $primary _background="#6d4aff" type="button">
 *   Click me
 * </StyledButton>;
 * ```
 */
export function cssComponent<
    Source extends StylableSource,
    Vars extends object = Record<never, never>,
>(
    source: Source,
    className: string,
    vars?: ValidateVars<Vars>,
) {
    type Node = CssComponentNode<Source>;
    type Props = CssComponentProps<Vars, ComponentPropsWithoutRef<Source>>;

    return forwardRef<Node, Props>(function CssComponent(
        props,
        externalRef
    ) {
        const {
            cssVars,
            cssClasses,
            restProps,
        } = splitProps(
            composeClassNames(className, props.className),
            props,
            vars,
        );

        const Tag = source as ElementType;

        return (
            <Tag
                {...restProps}
                className={cssClasses.join(' ')}
                ref={externalRef}
                style={{ ...props.style, ...cssVars }}
            />
        )
    });
}

export type CssComponent<
    Source extends StylableSource,
    Vars extends object = Record<never, never>,
> = ReturnType<typeof cssComponent<Source, Vars>>;

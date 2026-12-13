import {
    forwardRef,
    useLayoutEffect,
    useRef,
    type ElementType,
} from "react";
import { assignRefs } from "./refs";
import type {
    ValidateVars,
    StylableTagMap,
    StylableTagName,
    CssComponentProps,
} from "./types";
import { useSetCssVar } from "./useSetCssVar";
import { splitProps } from "./splitProps";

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
    TagName extends StylableTagName,
    Vars extends object = Record<never, never>,
>(
    tagName: TagName,
    className: string,
    vars?: ValidateVars<Vars>,
) {
    type Node = StylableTagMap[TagName];
    type Props = CssComponentProps<Vars, TagName>;

    return forwardRef<Node, Props>(function CssComponent(
        props,
        externalRef
    ) {
        const ref = useRef<Node>(null);
        const setCssVar = useSetCssVar(ref);

        const {
            cssVars,
            cssClasses,
            restProps,
        } = splitProps(className, props, vars);

        useLayoutEffect(() => {
            setCssVar(cssVars);
        });

        const Tag = tagName as ElementType;

        return (
            <Tag
                {...restProps}
                className={cssClasses.join(' ')}
                ref={assignRefs(ref, externalRef)}
            />
        )
    });
}


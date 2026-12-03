import {
    forwardRef,
    useCallback,
    useEffect,
    useRef,
    type ComponentPropsWithoutRef,
    type ElementType,
} from "react";
import { assignRefs } from "./refs";

type StylableTagMap = SVGElementTagNameMap & HTMLElementTagNameMap;
type StylableTagName = keyof StylableTagMap;

const useSetCssVar = (
    ref: { readonly current: ElementCSSInlineStyle | null }
) => useCallback((changes: Record<string, string>) => {
    Object.entries(changes).forEach(([variable, value]) => {
        ref.current?.style.setProperty(variable, value);
    });
// oxlint-disable-next-line react/exhaustive-deps - style exists on a ref and should not count
}, []);

type CssVarRecord = Record<`_${string}`, `--${string}`>;
type RejectInvalidKeys<
    Vars extends CssVarRecord
> = { [K in keyof Vars]: K extends `_${string}` ? Vars[K] : never };

export function cssComponent<
    const Vars extends CssVarRecord,
    TagName extends StylableTagName,
>(
    tagName: TagName,
    className: string,
    vars: Vars & RejectInvalidKeys<Vars>,
) {
    type Node = StylableTagMap[TagName];
    type Props = ComponentPropsWithoutRef<TagName> & {
        [Key in keyof Vars]?: string | number;
    };

    return forwardRef<Node, Props>(function Styled(
        props,
        externalRef
    ) {
        const ref = useRef<Node>(null);
        const setCssVar = useSetCssVar(ref);

        const cssVars: Record<string, string> = {};
        const restProps: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(props)) {
            const customProp = vars[key as `_${string}`];
            if (customProp) {
                cssVars[customProp] = String(value);
            } else {
                restProps[key] = value;
            }
        }

        useEffect(() => {
            setCssVar(cssVars);
        });

        const Tag = tagName as ElementType;

        return (
            <Tag
                {...restProps}
                className={className}
                ref={assignRefs(ref, externalRef)}
            />
        )
    });
}


import {
    forwardRef,
    useEffect,
    useRef,
    type ComponentPropsWithoutRef,
    type ElementType,
} from "react";
import { assignRefs } from "./refs";
import type {
    CssVar,
    ValidateVars,
    StylableTagMap,
    StylableTagName,
} from "./types";
import { useSetCssVar } from "./useSetCssVar";

export function cssComponent<
    Vars extends Record<string, string>,
    TagName extends StylableTagName,
>(
    tagName: TagName,
    className: string,
    vars: ValidateVars<Vars>,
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

        const cssVars: { [key: CssVar]: string } = {};
        const restProps: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(props)) {
            const cssVarName = vars[key] as CssVar;
            if (cssVarName) {
                cssVars[cssVarName] = String(value);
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


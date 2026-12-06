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
    CssVarProp,
    CssClassNameProp,
} from "./types";
import { useSetCssVar } from "./useSetCssVar";

function isCssVarProp(key: string): key is CssVarProp {
    return key.startsWith('_');
}
function isCssClassNameProp(key: string): key is CssClassNameProp {
    return key.startsWith('$');
}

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
        [Key in keyof Vars]?:
            Key extends CssVarProp
                ? string | number
                : Key extends CssClassNameProp
                    ? boolean
                    : never;
    };

    return forwardRef<Node, Props>(function Styled(
        props,
        externalRef
    ) {
        const ref = useRef<Node>(null);
        const setCssVar = useSetCssVar(ref);

        const cssVars: { [key: CssVar]: string } = {};
        const cssClasses: string[] = [className];
        const restProps: Record<string, unknown> = {};

        for (const [key, value] of Object.entries(props)) {
            if (isCssVarProp(key)) {
                cssVars[vars[key] as CssVar] = String(value);
            } else if (isCssClassNameProp(key)) {
                if (value) {
                    cssClasses.push(vars[key]);
                }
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
                className={cssClasses.join(' ')}
                ref={assignRefs(ref, externalRef)}
            />
        )
    });
}


import type { CssClassNameProp, CssComponentProps, CssVar, CssVarProp, StylableTagName } from "./types";


function isCssVarProp(key: string): key is CssVarProp {
    return key.startsWith('_');
}

function isCssClassNameProp(key: string): key is CssClassNameProp {
    return key.startsWith('$');
}

export function splitProps<
    Vars extends object,
    TagName extends StylableTagName,
    Props extends CssComponentProps<Vars, TagName>,
>(
    className: string,
    props: Props,
    vars?: Vars,
) {
    const cssVars: { [key: CssVar]: string } = {};
    const cssClasses: string[] = [className];
    const restProps: Record<string, unknown> = {};

    if (!vars) {
        return {
            cssVars,
            cssClasses,
            restProps: props,
        };
    }
    for (const [key, value] of Object.entries(props)) {
        if (isCssVarProp(key)) {
            if (vars[key]) {
                cssVars[vars[key] as CssVar] = String(value);
            }
        } else if (isCssClassNameProp(key)) {
            if (value && vars[key]) {
                cssClasses.push(vars[key]);
            }
        } else {
            restProps[key] = value;
        }
    }

    return {
        cssVars,
        cssClasses,
        restProps,
    };
}

import type { CssClassNameProp, CssVar, CssVarProp } from "./types";


function isCssVarProp(key: string): key is CssVarProp {
    return key.startsWith('_');
}

function isCssClassNameProp(key: string): key is CssClassNameProp {
    return key.startsWith('$');
}

export function splitProps<
    Vars extends object,
    Props extends object
>(
    className: string,
    props: Props,
    vars?: Vars,
) {
    const cssVars: { [key: CssVar]: string } = {};
    const cssClasses: string[] = [className];
    const restProps: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(props || {})) {
        if (isCssVarProp(key)) {
            if (vars[key] && vars[key].startsWith('--')) {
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

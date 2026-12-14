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

    for (const [key, value] of Object.entries(props)) {
        const mappedTo = vars?.[key as keyof Vars];

        if (mappedTo && isCssVarProp(key)) {
            if (String(mappedTo).startsWith('--')) {
                cssVars[mappedTo as CssVar] = String(value);
            }
        } else if (mappedTo && isCssClassNameProp(key)) {
            if (value) {
                cssClasses.push(String(mappedTo));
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

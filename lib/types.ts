
export type StylableTagMap = SVGElementTagNameMap & HTMLElementTagNameMap;
export type StylableTagName = keyof StylableTagMap;

export type CssVar = `--${string}`;
export type CssVarProp = `_${string}`;
export type CssClassNameProp = `$${string}`;

export type ValidateVars<Vars> = {
    [K in keyof Vars]:
        K extends CssVarProp
            ? Vars[K] extends CssVar
                ? Vars[K]
                : `css var \`${Vars[K] & string}\` must start with --`
            : K extends CssClassNameProp
                ? Vars[K]
                : `prop \`${K & string}\` must start with _ or $`;
};


export type StylableTagMap = SVGElementTagNameMap & HTMLElementTagNameMap;
export type StylableTagName = keyof StylableTagMap;

export type CssVar = `--${string}`;
export type CssVarProp = `_${string}`;

export type CssVarRecord = { [key: CssVarProp]: CssVar };

export type RejectInvalidKeys<
    Vars extends CssVarRecord
> = {
    [K in keyof Vars]: K extends CssVarProp ? Vars[K] : never
};

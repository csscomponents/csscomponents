import type { ComponentRef, ComponentType } from "react";

export type StylableTagMap = SVGElementTagNameMap & HTMLElementTagNameMap;
export type StylableTagName = keyof StylableTagMap;

export type StylableSource = StylableTagName | ComponentType<any>;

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

export type CssComponentProps<
    Vars extends object,
    BaseProps extends object,
> = BaseProps & {
    [Key in keyof Vars]?:
        Key extends CssVarProp
            ? string | number
            : Key extends CssClassNameProp
                ? boolean
                : never;
};

export type CssComponentNode<Source extends StylableSource> =
    Source extends StylableTagName
        ? StylableTagMap[Source]
        : Source extends ComponentType<any>
            ? ComponentRef<Source>
            : never;

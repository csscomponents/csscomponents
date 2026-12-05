import { useCallback, type RefObject } from "react";

export const useSetCssVar = (
    ref: RefObject<ElementCSSInlineStyle | null>
) => useCallback((changes: Record<string, string>) => {
    const node = ref.current;
    if (!node) {
        return;
    }
    Object.entries(changes).forEach(([variable, value]) => {
        node.style.setProperty(variable, value);
    });
}, [ref]);

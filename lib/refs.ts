import type { Ref, RefObject } from "react";

/*
    example:
    <input ref={assignRefs(foreignRef, localRef)} />
*/
function assign<T>(ref: Ref<T | null>, node: T | null) {
    if (typeof ref === "function") {
        ref(node);
    } else if (ref) {
        (ref as RefObject<T | null>).current = node;
    }
}
export const assignRefs = <T>(
    refA: Ref<T | null>,
    refB: Ref<T | null>,
) => (node: T | null) => {
    assign(refA, node);
    assign(refB, node);
};


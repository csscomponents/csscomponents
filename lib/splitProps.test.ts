import { describe, expect, it } from "vitest";
import { splitProps } from "./splitProps";

describe("splitProps", () => {
    const className = "btn";
    const vars = {
        _color: "--btn-color",
        _size: "--btn-size",
        $primary: "btn--primary",
        $outline: "btn--outline",
    } as const;

    it("always includes the base class in cssClasses", () => {
        const { cssClasses } = splitProps(className, {}, vars);
        expect(cssClasses).toEqual(["btn"]);
    });

    it("returns empty cssVars when no css-var props are passed", () => {
        const { cssVars } = splitProps(className, {}, vars);
        expect(cssVars).toEqual({});
    });

    it("maps a css-var prop to its resolved variable name", () => {
        const { cssVars } = splitProps(className, { _color: "red" } as never, vars);
        expect(cssVars).toEqual({ "--btn-color": "red" });
    });

    it("coerces non-string var values to strings", () => {
        const { cssVars } = splitProps(
            className,
            { _size: 42, _color: true } as never,
            vars,
        );
        expect(cssVars).toEqual({ "--btn-size": "42", "--btn-color": "true" });
    });

    it("includes a css class when its prop value is truthy", () => {
        const { cssClasses } = splitProps(
            className,
            { $primary: true } as never,
            vars,
        );
        expect(cssClasses).toEqual(["btn", "btn--primary"]);
    });

    it("excludes a css class when its prop value is falsy", () => {
        const { cssClasses } = splitProps(
            className,
            { $primary: false, $outline: undefined } as never,
            vars,
        );
        expect(cssClasses).toEqual(["btn"]);
    });

    it("pushes class names in insertion order of the props object", () => {
        const { cssClasses } = splitProps(
            className,
            { $outline: true, $primary: 1 } as never,
            vars,
        );
        // JS preserves string-key insertion order, so this is deterministic
        expect(cssClasses).toEqual(["btn", "btn--outline", "btn--primary"]);
    });

    it("passes regular props through untouched in restProps", () => {
        const { restProps } = splitProps(
            className,
            { id: "submit", disabled: true, onClick: () => {} } as never,
            vars,
        );
        expect(restProps).toEqual({
            id: "submit",
            disabled: true,
            onClick: expect.any(Function),
        });
    });

    it("does not leak prefixed props into restProps", () => {
        const { restProps } = splitProps(
            className,
            { _color: "red", $primary: true, id: "x" } as never,
            vars,
        );
        expect(restProps).toEqual({ id: "x" });
    });

    it("splits a mixed props object into all three buckets", () => {
        const { cssVars, cssClasses, restProps } = splitProps(
            className,
            {
                _color: "blue",
                $primary: true,
                $outline: false,
                type: "button",
                "aria-label": "Submit",
            } as never,
            vars,
        );

        expect(cssVars).toEqual({ "--btn-color": "blue" });
        expect(cssClasses).toEqual(["btn", "btn--primary"]);
        expect(restProps).toEqual({ type: "button", "aria-label": "Submit" });
    });

    it("handles props with falsy rest values without dropping them", () => {
        const { restProps } = splitProps(
            className,
            { count: 0, label: "" } as never,
            vars,
        );
        expect(restProps).toEqual({ count: 0, label: "" });
    });

    it("handles an empty vars map gracefully", () => {
        const { cssVars, cssClasses } = splitProps(
            className,
            { _color: "red", $primary: true } as never,
            {},
        );
        // vars lookups are undefined, but prefixed keys still never land in restProps
        expect(cssVars).toEqual({});
        expect(cssClasses).toEqual(["btn"]);
    });
});

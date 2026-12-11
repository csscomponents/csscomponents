import { describe, it, expect, vi, type Mock } from "vitest";
import type { Ref } from "react";
import { assignRefs } from "./refs";

const refObject = <T>(initial: T | null = null): { current: T | null } => ({
  current: initial,
});

const fnRef = <T>(): Mock<(node: T | null) => void> =>
  vi.fn() as unknown as Mock<(node: T | null) => void>;

describe("assignRefs", () => {
  describe("callback identity and invocation", () => {
    it("returns a function", () => {
      const cb = assignRefs<HTMLElement>(fnRef<HTMLElement>(), fnRef<HTMLElement>());
      expect(typeof cb).toBe("function");
    });

    it("calls the returned callback immediately when invoked (does not defer assignment)", () => {
      const refA = fnRef<HTMLElement>();
      const refB = fnRef<HTMLElement>();
      const cb = assignRefs(refA, refB);

      expect(refA).not.toHaveBeenCalled();
      expect(refB).not.toHaveBeenCalled();

      cb(null);

      expect(refA).toHaveBeenCalledTimes(1);
      expect(refB).toHaveBeenCalledTimes(1);
    });

    it("passes the same node instance to both refs", () => {
      const refA = fnRef<HTMLElement>();
      const refB = fnRef<HTMLElement>();
      const node = { id: "node" } as HTMLElement;

      assignRefs(refA, refB)(node);

      expect(refA).toHaveBeenCalledWith(node);
      expect(refB).toHaveBeenCalledWith(node);
      expect(refA.mock.calls[0][0]).toBe(refB.mock.calls[0][0]); // identical reference
    });
  });

  describe("function refs", () => {
    it("invokes both function refs with the node", () => {
      const refA = fnRef<HTMLElement>();
      const refB = fnRef<HTMLElement>();
      const node = { tag: "div" } as unknown as HTMLElement;

      assignRefs(refA, refB)(node);

      expect(refA).toHaveBeenCalledWith(node);
      expect(refB).toHaveBeenCalledWith(node);
    });

    it("invokes function refs with null", () => {
      const refA = fnRef<HTMLElement>();
      const refB = fnRef<HTMLElement>();

      assignRefs(refA, refB)(null);

      expect(refA).toHaveBeenCalledWith(null);
      expect(refB).toHaveBeenCalledWith(null);
    });

    it("works with non-element node types (e.g. strings)", () => {
      const refA = fnRef<string>();
      const refB = fnRef<string>();

      assignRefs<string>(refA, refB)("dom-node");

      expect(refA).toHaveBeenCalledWith("dom-node");
      expect(refB).toHaveBeenCalledWith("dom-node");
    });
  });

  describe("object refs (RefObject)", () => {
    it("sets .current on both ref objects", () => {
      const a = refObject<HTMLElement>();
      const b = refObject<HTMLElement>();
      const node = { tag: "input" } as unknown as HTMLElement;

      assignRefs<HTMLElement>(
        a as unknown as Ref<HTMLElement | null>,
        b as unknown as Ref<HTMLElement | null>,
      )(node);

      expect(a.current).toBe(node);
      expect(b.current).toBe(node);
    });

    it("overwrites a pre-existing .current value", () => {
      const a = refObject<HTMLElement>({ old: true } as unknown as HTMLElement);
      const node = { tag: "span" } as unknown as HTMLElement;

      assignRefs<HTMLElement>(a as unknown as Ref<HTMLElement | null>, fnRef<HTMLElement>())(node);

      expect(a.current).toBe(node);
    });

    it("sets .current to null when the callback receives null", () => {
      const a = refObject<HTMLElement>({ tag: "div" } as unknown as HTMLElement);
      const b = refObject<HTMLElement>();

      assignRefs<HTMLElement>(
        a as unknown as Ref<HTMLElement | null>,
        b as unknown as Ref<HTMLElement | null>,
      )(null);

      expect(a.current).toBeNull();
      expect(b.current).toBeNull();
    });
  });

  describe("mixed ref types", () => {
    it("handles one function ref and one object ref simultaneously", () => {
      const fnMock = fnRef<HTMLElement>();
      const objRef = refObject<HTMLElement>();
      const node = { tag: "ul" } as unknown as HTMLElement;

      assignRefs<HTMLElement>(fnMock, objRef as unknown as Ref<HTMLElement | null>)(node);

      expect(fnMock).toHaveBeenCalledWith(node);
      expect(objRef.current).toBe(node);
    });

    it("assigns in order: refA first, then refB", () => {
      const order: string[] = [];
      const refA = fnRef<HTMLElement>();
      refA.mockImplementation(() => order.push("A"));
      const refB = fnRef<HTMLElement>();
      refB.mockImplementation(() => order.push("B"));

      assignRefs(refA, refB)(null);

      expect(order).toEqual(["A", "B"]);
    });
  });

  describe("falsy / omitted refs", () => {
    it("does nothing when refA is undefined but still assigns refB", () => {
      const refB = fnRef<HTMLElement>();
      const node = { tag: "div" } as unknown as HTMLElement;

      expect(() =>
        assignRefs<HTMLElement>(undefined as unknown as Ref<HTMLElement | null>, refB)(node),
      ).not.toThrow();

      expect(refB).toHaveBeenCalledWith(node);
    });

    it("does nothing when refB is undefined but still assigns refA", () => {
      const refA = fnRef<HTMLElement>();
      const node = {} as HTMLElement;

      expect(() =>
        assignRefs<HTMLElement>(refA, undefined as unknown as Ref<HTMLElement | null>)(node),
      ).not.toThrow();

      expect(refA).toHaveBeenCalledWith(node);
    });

    it("does nothing when both refs are undefined", () => {
      const cb = assignRefs<HTMLElement>(
        undefined as unknown as Ref<HTMLElement | null>,
        undefined as unknown as Ref<HTMLElement | null>,
      );

      expect(() => cb({} as HTMLElement)).not.toThrow();
    });
  });

  describe("repeated invocation (React lifecycle behaviour)", () => {
    it("updates both refs on every call, simulating mount/unmount", () => {
      const fnMock = fnRef<HTMLElement>();
      const objRef = refObject<HTMLElement>();
      const cb = assignRefs<HTMLElement>(fnMock, objRef as unknown as Ref<HTMLElement | null>);
      const node = { tag: "div" } as unknown as HTMLElement;

      cb(node); // mount
      expect(fnMock).toHaveBeenCalledTimes(1);
      expect(fnMock).toHaveBeenLastCalledWith(node);
      expect(objRef.current).toBe(node);

      cb(null); // unmount
      expect(fnMock).toHaveBeenCalledTimes(2);
      expect(fnMock).toHaveBeenLastCalledWith(null);
      expect(objRef.current).toBeNull();

      const newNode = { tag: "p" } as unknown as HTMLElement;
      cb(newNode); // remount
      expect(fnMock).toHaveBeenCalledTimes(3);
      expect(objRef.current).toBe(newNode);
    });

    it("tracks node replacements correctly across multiple remounts", () => {
      const objRefA = refObject<HTMLElement>();
      const objRefB = refObject<HTMLElement>();
      const cb = assignRefs<HTMLElement>(
        objRefA as unknown as Ref<HTMLElement | null>,
        objRefB as unknown as Ref<HTMLElement | null>,
      );
      const first = {} as HTMLElement;
      const second = {} as HTMLElement;

      cb(first);
      cb(second);

      expect(objRefA.current).toBe(second);
      expect(objRefB.current).toBe(second);
    });
  });
});

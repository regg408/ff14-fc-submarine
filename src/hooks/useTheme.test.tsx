import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useTheme } from "./useTheme";

describe("useTheme", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "";
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: vi.fn(),
    });
  });

  it("uses the system preference by default and reacts to system changes", () => {
    let systemIsDark = false;
    const listeners = new Set<EventListener>();
    const mediaQuery = {
      get matches() {
        return systemIsDark;
      },
      addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") listeners.add(listener);
      },
      removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        if (typeof listener === "function") listeners.delete(listener);
      },
    };
    vi.mocked(window.matchMedia).mockReturnValue(mediaQuery as MediaQueryList);

    renderHook(() => useTheme());
    expect(document.documentElement).not.toHaveClass("dark");

    systemIsDark = true;
    act(() => {
      listeners.forEach((listener) => listener(new Event("change")));
    });

    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("applies and persists a manually selected theme", () => {
    vi.mocked(window.matchMedia).mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    const { result } = renderHook(() => useTheme());

    act(() => result.current.setPreference("dark"));

    expect(document.documentElement).toHaveClass("dark");
    expect(window.localStorage.getItem("fc-submarine-theme")).toBe("dark");
  });
});

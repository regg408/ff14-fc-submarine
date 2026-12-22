import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { defaultAnnouncementTemplate } from "../lib/template";
import { useAnnouncementTemplate } from "./useAnnouncementTemplate";

describe("useAnnouncementTemplate", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("uses the default template when no saved template exists", () => {
    const { result } = renderHook(() => useAnnouncementTemplate());

    expect(result.current.template).toBe(defaultAnnouncementTemplate);
    expect(window.localStorage.getItem("fc-submarine-announcement-template")).toBe(
      defaultAnnouncementTemplate,
    );
  });

  it("saves edits and restores them in a new hook instance", () => {
    const { result, unmount } = renderHook(() => useAnnouncementTemplate());
    const editedTemplate = "自訂公告：{share-price} gil";

    act(() => result.current.setTemplate(editedTemplate));

    expect(window.localStorage.getItem("fc-submarine-announcement-template")).toBe(
      editedTemplate,
    );
    unmount();

    const reopened = renderHook(() => useAnnouncementTemplate());
    expect(reopened.result.current.template).toBe(editedTemplate);
  });
});

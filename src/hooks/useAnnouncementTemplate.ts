import { useEffect, useState } from "react";
import { defaultAnnouncementTemplate } from "../lib/template";

const storageKey = "fc-submarine-announcement-template";

function readStoredTemplate(): string {
  try {
    return window.localStorage.getItem(storageKey) ?? defaultAnnouncementTemplate;
  } catch (error) {
    console.error("無法讀取公告模板。", error);
    return defaultAnnouncementTemplate;
  }
}

export function useAnnouncementTemplate() {
  const [template, setTemplate] = useState(readStoredTemplate);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, template);
    } catch (error) {
      console.error("無法儲存公告模板。", error);
    }
  }, [template]);

  return { template, setTemplate };
}

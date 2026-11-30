"use client";

import { usePathname } from "next/navigation";

export function ResultsPageText({ text, resultsText }: { text: string; resultsText: string }) {
  return usePathname() === "/results" ? resultsText : text;
}

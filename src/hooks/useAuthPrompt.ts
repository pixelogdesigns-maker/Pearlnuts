import { useContext } from "react";
import { AuthPromptContext } from "@/context/AuthPromptContext";
import type { AuthPromptValue } from "@/context/AuthPromptContext";

export function useAuthPrompt(): AuthPromptValue {
  const ctx = useContext(AuthPromptContext);
  if (!ctx) throw new Error("useAuthPrompt must be used inside <AuthPromptProvider>");
  return ctx;
}

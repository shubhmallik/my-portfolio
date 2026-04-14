"use client";
import { createContext, useContext, useState, ReactNode } from "react";

type CursorState = {
  active: boolean;
  content: string;
};

interface CursorContextType {
  cursorState: CursorState;
  setCursorState: (state: CursorState) => void;
  setCursorContent: (content: string) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>({ active: false, content: "" });

  const setCursorContent = (content: string) => {
    setCursorState({ active: true, content });
  };

  const resetCursor = () => {
    setCursorState({ active: false, content: "" });
  };

  return (
    <CursorContext.Provider value={{ cursorState, setCursorState, setCursorContent, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (context === undefined) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
}

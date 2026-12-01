"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { BoardSlug } from "./types";

interface BoardContextType {
  board: BoardSlug;
  setBoard: (b: BoardSlug) => void;
  boardName: string;
  shortLabel: string;
  affiliationText: string;
  accentColor: "emerald" | "blue";
  urlPrefix: string;
  otherBoard: BoardSlug;
  otherBoardName: string;
  otherBoardPrefix: string;
  schoolName: string;
  getBoardName: () => string;
  getSchoolName: () => string;
}

const BoardContext = createContext<BoardContextType>({
  board: "cbse",
  setBoard: () => {},
  boardName: "Central Board of Secondary Education (CBSE)",
  shortLabel: "CBSE Board",
  affiliationText: "CBSE Affiliation No. 830680 • Hoskote",
  accentColor: "blue",
  urlPrefix: "/cbse",
  otherBoard: "state",
  otherBoardName: "Karnataka State Board",
  otherBoardPrefix: "/state",
  schoolName: "Sri Vivekananda Vidya Kendra",
  getBoardName: () => "CBSE Board",
  getSchoolName: () => "Sri Vivekananda Vidya Kendra",
});

export function BoardProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Initialize deterministically from pathname so SSR and initial client hydration match
  const [board, setBoardState] = useState<BoardSlug>(() =>
    pathname?.startsWith("/state") ? "state" : "cbse"
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qBoard = params.get("board");
    if (pathname?.startsWith("/state") || qBoard === "state") {
      setBoardState("state");
      localStorage.setItem("svvk_active_board", "state");
      document.cookie = "school_erp_board=state; path=/; max-age=604800";
    } else if (pathname?.startsWith("/cbse") || qBoard === "cbse") {
      setBoardState("cbse");
      localStorage.setItem("svvk_active_board", "cbse");
      document.cookie = "school_erp_board=cbse; path=/; max-age=604800";
    } else {
      const stored = localStorage.getItem("svvk_active_board");
      if (stored === "state" || stored === "cbse") {
        setBoardState(stored);
      }
    }
  }, [pathname]);

  const setBoard = (newBoard: BoardSlug) => {
    setBoardState(newBoard);
    if (typeof window !== "undefined") {
      localStorage.setItem("svvk_active_board", newBoard);
      document.cookie = `school_erp_board=${newBoard}; path=/; max-age=604800`;
    }
  };

  const isState = board === "state";

  const value: BoardContextType = {
    board,
    setBoard,
    boardName: isState
      ? "Karnataka State Board (KSEAB)"
      : "Central Board of Secondary Education (CBSE)",
    shortLabel: isState ? "State Board" : "CBSE Board",
    affiliationText: isState
      ? "Karnataka State Board (KSEAB) • Hoskote"
      : "CBSE Affiliation No. 830680 • Hoskote",
    accentColor: isState ? "emerald" : "blue",
    urlPrefix: isState ? "/state" : "/cbse",
    otherBoard: isState ? "cbse" : "state",
    otherBoardName: isState ? "CBSE Board" : "Karnataka State Board",
    otherBoardPrefix: isState ? "/cbse" : "/state",
    schoolName: isState
      ? "Swamy Vivekananda Vidya Kendra"
      : "Sri Vivekananda Vidya Kendra",
    getBoardName: () => (isState ? "Karnataka State Board" : "CBSE Board"),
    getSchoolName: () =>
      isState
        ? "Swamy Vivekananda Vidya Kendra"
        : "Sri Vivekananda Vidya Kendra",
  };

  return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}

export function useBoard() {
  return useContext(BoardContext);
}

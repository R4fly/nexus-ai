"use client";

import { useState, useEffect, useCallback } from "react";

export function useScrollToBottom() {
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const checkScrollPosition = useCallback(() => {
    const scrollPosition = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const isNearBottom = scrollPosition >= documentHeight - 100;

    setIsAtBottom(isNearBottom);
    setShowScrollButton(window.scrollY > 300 && !isNearBottom);
  }, []);

  useEffect(() => {
    checkScrollPosition();

    window.addEventListener("scroll", checkScrollPosition, { passive: true });
    return () => window.removeEventListener("scroll", checkScrollPosition);
  }, [checkScrollPosition]);

  const scrollToBottom = useCallback(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }, []);

  return {
    isAtBottom,
    showScrollButton,
    scrollToBottom,
  };
}

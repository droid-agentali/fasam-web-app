"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ImageProtection() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showProtectionNotice = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    // 1. Right Click (Context Menu) Protection for Images
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      // Allow right clicks on inputs/textareas for normal editing
      if (isInput) return;

      const isImage =
        target.tagName === "IMG" ||
        target.tagName === "PICTURE" ||
        target.tagName === "CANVAS" ||
        target.closest("img") !== null ||
        target.closest("[data-protected-image]") !== null ||
        target.closest(".protected-image") !== null;

      if (isImage) {
        e.preventDefault();
        showProtectionNotice("Right-click is disabled to protect product images.");
      }
    };

    // 2. Drag & Drop Protection for Images
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isImage =
        target.tagName === "IMG" ||
        target.tagName === "PICTURE" ||
        target.closest("img") !== null ||
        target.closest("[data-protected-image]") !== null;

      if (isImage) {
        e.preventDefault();
        showProtectionNotice("Image dragging is disabled.");
      }
    };

    // 3. Keyboard Shortcuts Protection (Save, Print, Inspect, Win+Shift+S Snipping Tool)
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.ctrlKey || e.metaKey;
      const isMetaOrWin = e.metaKey || e.key === "Meta" || e.key === "Win" || e.code?.startsWith("Meta");
      const key = e.key.toLowerCase();

      // Pre-blur instantly on Windows/Meta key or Shift combination
      if (isMetaOrWin || e.key === "Meta" || e.key === "Win" || e.shiftKey) {
        document.body.classList.add("window-unfocused");
      }

      // Block Snipping Tool (Win + Shift + S or Cmd + Shift + S/4/3/5)
      if (
        (isMetaOrWin && (e.shiftKey || key === "s")) ||
        (isCmdOrCtrl && e.shiftKey && key === "s") ||
        e.key === "PrintScreen" || e.key === "PrtScn"
      ) {
        document.body.classList.add("window-unfocused");
        showProtectionNotice("Screenshot shortcut detected. Product images are protected.");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("").catch(() => {});
        }
        return;
      }

      // Block Save Page (Ctrl+S / Cmd+S without shift)
      if (isCmdOrCtrl && !e.shiftKey && key === "s") {
        e.preventDefault();
        showProtectionNotice("Saving page images is disabled.");
        return;
      }

      // Block Print (Ctrl+P / Cmd+P)
      if (isCmdOrCtrl && key === "p") {
        e.preventDefault();
        showProtectionNotice("Printing product catalog pages is restricted.");
        return;
      }

      // Block View Source (Ctrl+U / Cmd+U)
      if (isCmdOrCtrl && key === "u") {
        e.preventDefault();
        showProtectionNotice("Page source inspection is restricted.");
        return;
      }

      // Block Inspect Element (F12 or Ctrl+Shift+I / Cmd+Option+I / Ctrl+Shift+C)
      if (
        e.key === "F12" ||
        (isCmdOrCtrl && e.shiftKey && (key === "i" || key === "c" || key === "j"))
      ) {
        e.preventDefault();
        showProtectionNotice("Developer inspection tools are restricted on image assets.");
        return;
      }
    };

    // 4. PrintScreen / Screenshot Key Detection
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen" || e.key === "PrtScn") {
        document.body.classList.add("window-unfocused");
        showProtectionNotice("Screenshot action detected. Product images blurred.");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("").catch(() => {});
        }
      }
    };

    // 5. Blur State Management: Only unblur when user active on the window again
    const handleWindowBlur = () => {
      document.body.classList.add("window-unfocused");
    };

    const handleUserActive = () => {
      if (document.hasFocus() && !document.hidden) {
        document.body.classList.remove("window-unfocused");
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.classList.add("window-unfocused");
      }
    };

    // 6. Mobile Touch & Multi-finger Gesture Protection (e.g. 3-finger swipe screenshot on Android)
    const handleTouchStart = (e: TouchEvent) => {
      // If multi-touch detected (2 or 3+ fingers used in gesture shortcuts)
      if (e.touches.length >= 2) {
        document.body.classList.add("window-unfocused");
        showProtectionNotice("Multi-touch screenshot gesture detected. Content blurred.");
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isImage =
        target.tagName === "IMG" ||
        target.tagName === "PICTURE" ||
        target.closest("img") !== null ||
        target.closest("[data-protected-image]") !== null ||
        target.closest(".protected-image") !== null;

      if (isImage && e.touches.length > 1) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        // Keep blur briefly active so screenshot gesture frame doesn't capture unblurred state
        setTimeout(() => {
          if (document.hasFocus() && !document.hidden) {
            document.body.classList.remove("window-unfocused");
          }
        }, 400);
      }
    };

    document.addEventListener("contextmenu", handleContextMenu, true);
    document.addEventListener("dragstart", handleDragStart, true);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("keyup", handleKeyUp, true);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleUserActive);
    window.addEventListener("mousemove", handleUserActive);
    window.addEventListener("click", handleUserActive);
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("pagehide", handleWindowBlur);
    window.addEventListener("orientationchange", handleWindowBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("dragstart", handleDragStart, true);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("keyup", handleKeyUp, true);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleUserActive);
      window.removeEventListener("mousemove", handleUserActive);
      window.removeEventListener("click", handleUserActive);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("pagehide", handleWindowBlur);
      window.removeEventListener("orientationchange", handleWindowBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-[99999] max-w-sm bg-slate-900/95 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md border border-slate-700/60 flex items-center gap-3 text-sm pointer-events-none select-none"
        >
          <div className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold text-xs">
            ©
          </div>
          <div>
            <p className="font-semibold text-slate-100 text-xs">Protected Content</p>
            <p className="text-slate-300 text-xs leading-snug">{toastMessage}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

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

    // 3. Keyboard Shortcuts Protection (Save Page, Print Page, Inspect)
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      // Never interfere when user is actively typing in form inputs or textareas
      if (isInput) return;

      const isCmdOrCtrl = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();

      // Block Save Page (Ctrl+S / Cmd+S)
      if (isCmdOrCtrl && key === "s") {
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

    document.addEventListener("contextmenu", handleContextMenu, true);
    document.addEventListener("dragstart", handleDragStart, true);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("dragstart", handleDragStart, true);
      document.removeEventListener("keydown", handleKeyDown, true);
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
          className="fixed bottom-24 right-6 z-[99999] max-w-sm bg-slate-900/95 text-white px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md border border-slate-700/60 flex items-center gap-3 text-sm pointer-events-none select-none"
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

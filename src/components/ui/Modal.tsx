"use client";

import { useEffect } from "react";
import { X } from "@/components/ui/Icons";

/** Dimmed backdrop + centred panel. Esc / backdrop click closes. */
export function Modal({
  onClose,
  children,
  className = "",
  z = "z-[70]",
}: {
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  z?: string;
}) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);

  return (
    <div
      className={`fixed inset-0 ${z} flex items-start justify-center overflow-y-auto bg-[#0F172A]/55 p-4 sm:items-center`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal className={`relative my-auto bg-white shadow-[0_20px_60px_rgba(15,23,42,.35)] ${className}`}>
        {children}
      </div>
    </div>
  );
}

/** Figma close button: 40x40, radius 16.7, #EDF2FA */
export function CloseButton({ onClick, className = "" }: { onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-[16.7px] bg-[#EDF2FA] text-[#1E293B] hover:bg-[#E2E8F4] ${className}`}
    >
      <X size={16} strokeWidth={2.2} />
    </button>
  );
}

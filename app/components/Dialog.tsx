"use client";

import { useEffect, useRef } from "react";
import { Close } from "./Icons";

/** Full-screen dialog on the native element, so focus and Escape just work. */
export default function Dialog({
  label,
  onClose,
  children,
  className = "bg-ink text-white",
}: {
  label: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 grid size-12 place-items-center md:right-6 md:top-4"
      >
        <Close className="size-7" />
      </button>
      {children}
    </dialog>
  );
}

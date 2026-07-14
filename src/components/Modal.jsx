import React, { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ open, title, children, onClose }) {
  useEffect(() => {
    if (!open) return;
    const close = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    document.body.classList.add("modal-open");
    return () => {
      window.removeEventListener("keydown", close);
      document.body.classList.remove("modal-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" role="dialog" aria-modal="true" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  );
}

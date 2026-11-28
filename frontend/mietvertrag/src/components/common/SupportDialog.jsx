import React, { useEffect, useRef } from "react";
import siteConfig from "../../config/siteConfig.js";

const donationAmounts = [2, 5, 10];

export default function SupportDialog({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="support-dialog"
      aria-labelledby="support-dialog-title"
      aria-describedby="support-dialog-description"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="support-dialog__panel">
        <button
          type="button"
          className="support-dialog__close"
          onClick={onClose}
          aria-label="Dialog schließen"
          autoFocus
        >
          ×
        </button>
        <h2 id="support-dialog-title">Projekt unterstützen</h2>
        <p id="support-dialog-description">
          Wenn Ihnen der kostenlose Mietvertrag Generator geholfen hat,
          unterstützen Sie gerne seine Weiterentwicklung.
        </p>
        <div
          className="support-dialog__options"
          role="group"
          aria-label="Unterstützungsbetrag auswählen"
        >
          {donationAmounts.map((amount) => (
            <a
              key={amount}
              className="support-dialog__option"
              href={`${siteConfig.paypalUrl}/${amount}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${amount} € via PayPal unterstützen (öffnet in neuem Tab)`}
            >
              €{amount}
            </a>
          ))}
          <a
            className="support-dialog__option support-dialog__option--any"
            href={siteConfig.paypalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Eigenen Betrag bei PayPal auswählen (öffnet in neuem Tab)"
          >
            Wunschbetrag
          </a>
        </div>
      </section>
    </dialog>
  );
}

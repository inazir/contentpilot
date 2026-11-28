import React from "react";

export default function SupportCoffeeButton({ variant = "footer", onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`support-coffee support-coffee--${variant}`}
      aria-haspopup="dialog"
      aria-label="Projekt unterstützen"
    >
      <span aria-hidden="true">♡</span>
      <span>{variant === "header" ? "Unterstützen" : "Projekt unterstützen"}</span>
    </button>
  );
}

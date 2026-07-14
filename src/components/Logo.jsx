import React from "react";

export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? "logo--light" : ""}`} aria-label="CoreBTR">
      <div>
        <span>core</span><strong>BTR</strong><sup>+</sup>
      </div>
      <small>Believe. Trust. Revise</small>
    </div>
  );
}

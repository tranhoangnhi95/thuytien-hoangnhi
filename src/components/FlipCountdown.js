import React, { useEffect, useState } from "react";

function formatNumber(value) {
  return String(value).padStart(2, "0");
}

export default function FlipCountdown({ days, hours, minutes, seconds, isFinished }) {
  const units = isFinished
    ? [
        { key: "k1", label: "", value: "Kỷ" },
        { key: "k2", label: "", value: "niệm" },
        { key: "k3", label: "", value: "ngày" },
        { key: "k4", label: "", value: "cưới" },
      ]
    : [
        { key: "days", label: "Ngày", value: formatNumber(days) },
        { key: "hours", label: "Giờ", value: formatNumber(hours) },
        { key: "minutes", label: "Phút", value: formatNumber(minutes) },
        { key: "seconds", label: "Giây", value: formatNumber(seconds) },
      ];

  return (
    <div
      className={`countdown ${isFinished ? "countdown--finished" : ""}`}
      role="timer"
      aria-live="off"
      aria-label={
        isFinished
          ? "Kỷ niệm ngày cưới"
          : `Còn ${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`
      }
    >
      {units.map((unit) => (
        <FlipUnit
          key={unit.key}
          label={unit.label}
          value={unit.value}
          isFinished={isFinished}
        />
      ))}
    </div>
  );
}

function FlipUnit({ value, label, isFinished }) {
  const [display, setDisplay] = useState(value);
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    if (value === display) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplay(value);
      setFlip(false);
      return undefined;
    }

    setFlip(true);
    const timer = setTimeout(() => {
      setDisplay(value);
      setFlip(false);
    }, 280);

    return () => clearTimeout(timer);
  }, [value, display]);

  return (
    <div className="countdown-item">
      <div className={`flip-card ${flip ? "flip" : ""} ${isFinished ? "flip-card--word" : ""}`}>
        <span className="flip-card__value">{display}</span>
      </div>
      {!isFinished && <span className="countdown-label">{label}</span>}
    </div>
  );
}

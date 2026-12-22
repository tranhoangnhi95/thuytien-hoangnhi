import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-04-12T09:00:00").getTime();

function calculateTimeLeft() {
  const distance = TARGET_DATE - Date.now();

  if (distance <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
    isFinished: false,
  };
}

export default function useCountdown() {
  const [state, setState] = useState(calculateTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setState((prev) => {
        const next = calculateTimeLeft();
        if (prev.isFinished && next.isFinished) {
          return prev;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return state;
}

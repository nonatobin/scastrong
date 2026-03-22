"use client";

import { useState, useEffect } from "react";

const ELECTION_END = new Date("2026-04-29T16:00:00-07:00");

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      const now = new Date();
      const diff = ELECTION_END.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="flex gap-4 justify-center">
        {["Days", "Hours", "Min", "Sec"].map((label) => (
          <div key={label} className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
              <div className="text-3xl font-bold text-white">--</div>
            </div>
            <div className="text-xs text-white/80 mt-1">{label}</div>
          </div>
        ))}
      </div>
    );
  }

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className="flex gap-4 justify-center">
      {units.map((unit) => (
        <div key={unit.label} className="text-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[70px]">
            <div className="text-3xl font-bold text-white">
              {String(unit.value).padStart(2, "0")}
            </div>
          </div>
          <div className="text-xs text-white/80 mt-1">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}

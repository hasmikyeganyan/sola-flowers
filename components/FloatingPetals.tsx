"use client";

import { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  size: number;
  opacity: number;
  color: string;
}

const PETAL_COLORS = [
  "rgba(242, 216, 208, 0.75)",
  "rgba(232, 217, 204, 0.7)",
  "rgba(201, 169, 110, 0.4)",
  "rgba(196, 148, 148, 0.5)",
  "rgba(248, 244, 239, 0.85)",
];

function PetalSVG({
  color,
  size,
}: {
  color: string;
  size: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 24 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ filter: "blur(0.3px)" }}
    >
      <path
        d="M12 2C12 2 22 10 22 20C22 26.627 17.523 32 12 32C6.477 32 2 26.627 2 20C2 10 12 2 12 2Z"
        fill={color}
        style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.06))" }}
      />
      <path
        d="M12 4C12 4 11 18 12 32"
        stroke="rgba(201, 169, 110, 0.25)"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FloatingPetals({ count = 16 }: { count?: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${10 + Math.random() * 14}s`,
      animationDelay: `${Math.random() * 12}s`,
      size: Math.floor(10 + Math.random() * 14),
      opacity: 0.4 + Math.random() * 0.5,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));
    setPetals(generated);
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: "-60px",
            left: p.left,
            opacity: p.opacity,
            animation: `petalDrift ${p.animationDuration} linear ${p.animationDelay} infinite`,
          }}
        >
          <PetalSVG color={p.color} size={p.size} />
        </div>
      ))}
    </div>
  );
}

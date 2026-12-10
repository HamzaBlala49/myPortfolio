const particles = [
  { left: "8%", top: "22%", size: 3, color: "#a78bfa", delay: "0s", duration: "7s" },
  { left: "15%", top: "68%", size: 2, color: "#4cc9f0", delay: "1.2s", duration: "9s" },
  { left: "27%", top: "38%", size: 2, color: "#f15bb5", delay: "2.4s", duration: "8s" },
  { left: "42%", top: "76%", size: 3, color: "#fee440", delay: "0.7s", duration: "10s" },
  { left: "53%", top: "18%", size: 2, color: "#06d6a0", delay: "3.1s", duration: "7.5s" },
  { left: "64%", top: "58%", size: 2, color: "#c4b5fd", delay: "1.8s", duration: "11s" },
  { left: "76%", top: "30%", size: 3, color: "#4cc9f0", delay: "0.4s", duration: "9.5s" },
  { left: "84%", top: "72%", size: 2, color: "#f15bb5", delay: "2.8s", duration: "8.5s" },
  { left: "92%", top: "44%", size: 2, color: "#fee440", delay: "1.5s", duration: "10.5s" },
  { left: "35%", top: "12%", size: 2, color: "#a78bfa", delay: "4s", duration: "12s" },
  { left: "70%", top: "84%", size: 2, color: "#06d6a0", delay: "2.2s", duration: "8s" },
  { left: "20%", top: "48%", size: 2, color: "#fee440", delay: "3.6s", duration: "9s" },
] as const;

export function Particles({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((particle) => (
        <span
          key={`${particle.left}-${particle.top}`}
          className="absolute animate-float-soft"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            opacity: 0.55,
            boxShadow: `0 0 10px ${particle.color}`,
          }}
        />
      ))}
    </div>
  );
}

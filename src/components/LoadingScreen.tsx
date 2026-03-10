import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"sunrise" | "text" | "ready">("sunrise");

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1.5;
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress > 30) setPhase("text");
    if (progress >= 100) {
      setPhase("ready");
      setTimeout(onComplete, 800);
    }
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-end overflow-hidden bg-gradient-to-b from-[hsl(28,60%,85%)] via-[hsl(14,80%,75%)] to-[hsl(28,60%,90%)]">
      {/* Sky gradient that shifts with progress */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `linear-gradient(to bottom, 
            hsl(28, ${20 + progress * 0.4}%, ${40 + progress * 0.5}%) 0%, 
            hsl(14, ${60 + progress * 0.3}%, ${55 + progress * 0.3}%) 40%, 
            hsl(28, 60%, 90%) 100%)`,
        }}
      />

      {/* Sun */}
      <div
        className="absolute rounded-full transition-all duration-700"
        style={{
          width: "120px",
          height: "120px",
          background: `radial-gradient(circle, hsl(45, 100%, 90%) 0%, hsl(14, 100%, 70%) 50%, transparent 70%)`,
          bottom: `${Math.min(progress * 1.5, 60)}%`,
          left: "50%",
          transform: "translateX(-50%)",
          opacity: Math.min(progress / 30, 1),
          boxShadow: `0 0 80px 40px hsl(14, 100%, 70%, ${Math.min(progress / 100, 0.5)})`,
        }}
      />

      {/* Hills silhouette */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        style={{ opacity: Math.min(progress / 20, 1) }}
      >
        <path
          fill="hsl(16, 24%, 26%)"
          fillOpacity="0.3"
          d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,218.7C672,213,768,171,864,165.3C960,160,1056,192,1152,197.3C1248,203,1344,181,1392,170.7L1440,160L1440,320L0,320Z"
        />
        <path
          fill="hsl(16, 24%, 30%)"
          fillOpacity="0.4"
          d="M0,256L60,250.7C120,245,240,235,360,240C480,245,600,267,720,261.3C840,256,960,224,1080,218.7C1200,213,1320,235,1380,245.3L1440,256L1440,320L0,320Z"
        />
        <path
          fill="hsl(28, 60%, 90%)"
          d="M0,288L80,282.7C160,277,320,267,480,272C640,277,800,299,960,298.7C1120,299,1280,277,1360,266.7L1440,256L1440,320L0,320Z"
        />
      </svg>

      {/* Fireflies */}
      {progress > 40 &&
        Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-firefly"
            style={{
              width: `${4 + Math.random() * 4}px`,
              height: `${4 + Math.random() * 4}px`,
              background: "hsl(45, 100%, 85%)",
              boxShadow: "0 0 8px 3px hsl(45, 100%, 85%, 0.6)",
              left: `${15 + Math.random() * 70}%`,
              bottom: `${20 + Math.random() * 40}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center pb-20 px-6">
        {/* Title text */}
        <h1
          className="font-display text-3xl md:text-5xl font-bold text-foreground text-center mb-2 transition-all duration-700"
          style={{
            opacity: phase === "sunrise" ? 0 : 1,
            transform: phase === "sunrise" ? "translateY(20px)" : "translateY(0)",
          }}
        >
          Your journey to the future begins
        </h1>
        <p
          className="font-body text-lg text-muted-foreground text-center mb-8 transition-all duration-700"
          style={{
            opacity: phase === "text" || phase === "ready" ? 1 : 0,
            transitionDelay: "0.3s",
          }}
        >
          Explore careers, learn skills, discover your path
        </p>

        {/* Path-shaped loading bar */}
        <div className="relative w-64 md:w-80 h-3 rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-200 animate-path-glow"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: `linear-gradient(90deg, hsl(var(--sunrise-orange)), hsl(var(--sunrise-orange) / 0.7))`,
              boxShadow: "0 0 12px hsl(var(--sunrise-orange) / 0.5)",
            }}
          />
        </div>
        <p className="font-display text-sm text-muted-foreground mt-3">
          {progress < 100 ? `Loading... ${Math.round(progress)}%` : "Welcome!"}
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;

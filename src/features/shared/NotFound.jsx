import { useState, useEffect } from "react";
import { Compass, Home, RefreshCw } from "lucide-react";

const NotFound = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="min-h-screen bg-[#02040a] text-[#eaf6ff] flex items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(79, 216, 255, 0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79, 216, 255, 0.25) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient radial glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#4fd8ff]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#2f8bff]/15 blur-3xl" />

      {/* Animated background particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="pointer-events-none absolute w-1.5 h-1.5 bg-[#4fd8ff] rounded-full opacity-25 animate-pulse"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Main glassmorphic card */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#008cff]/20 bg-[#09132a]/75 backdrop-blur-xl p-8 sm:p-10 text-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.78)]">
        {/* Top accent line */}
        <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff]" />

        {/* Icon */}
        <div className="mb-6 flex justify-center">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#4fd8ff]/30 bg-[#0e1d3d]/80 shadow-[0_0_30px_-5px_rgba(79,216,255,0.35)]">
            <Compass className="h-8 w-8 text-[#4fd8ff]" />
          </div>
        </div>

        {/* 404 Display */}
        <h1 className="font-display text-7xl sm:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#eaf6ff] via-[#4fd8ff] to-[#2f8bff] mb-3 select-none">
          404
        </h1>

        {/* Message */}
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#eaf6ff] mb-3">
          Page Not Found
        </h2>
        <p className="text-sm sm:text-base text-[#9db4d0] mb-8 max-w-md mx-auto leading-relaxed">
          Oops! It seems like you&apos;ve taken a wrong turn. The page
          you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <button
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#4fd8ff] to-[#2f8bff] px-6 py-3 text-sm font-semibold text-[#02040a] shadow-[0_10px_30px_-10px_rgba(79,216,255,0.5)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4fd8ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09132a] cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
          <button
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#008cff]/25 bg-[#0e1d3d]/70 px-6 py-3 text-sm font-semibold text-[#eaf6ff] transition-all duration-200 hover:border-[#4fd8ff]/50 hover:bg-[#0e1d3d] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4fd8ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09132a] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-[#4fd8ff]" />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;

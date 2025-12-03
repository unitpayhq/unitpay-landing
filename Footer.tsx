import React, { useState, useEffect, useRef } from "react";

const RevMaxLogo: React.FC = () => {
  const [animationPosition, setAnimationPosition] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const animationRef = useRef<number>(0);
  const textRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle mouse movement to track cursor position
  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePosition({ x, y });
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full py-16 mb-12 relative overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}>
      {/* Main RevMax text with shiny-heading class */}
      <div className="relative">
        <div
          ref={textRef}
          className="text-[12rem] md:text-[15rem] lg:text-[20rem] font-bold tracking-tighter text-center whitespace-nowrap shiny-heading"
          style={{
            WebkitFontSmoothing: "antialiased",
          }}>
          RevMax AI
        </div>

        {/* Cursor-following shine overlay (works with the shiny-heading base) */}
        {isHovering && (
          <div
            className="absolute inset-0 text-[12rem] md:text-[15rem] lg:text-[20rem] font-bold tracking-tighter text-center whitespace-nowrap pointer-events-none"
            style={{
              color: "transparent",
              backgroundImage: `
                radial-gradient(
                  circle at ${mousePosition.x}% ${mousePosition.y}%,
                  rgba(255, 255, 255, 0.8) 0%,
                  rgba(255, 255, 255, 0.6) 10%, 
                  rgba(200, 200, 200, 0.3) 25%,
                  transparent 40%
                )
              `,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}>
            RevMax AI
          </div>
        )}
      </div>

      {/* Multi-border SVG-like effect overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
            linear-gradient(to bottom, transparent 49.8%, rgba(255, 255, 255, 0.05) 50%, transparent 50.2%),
            linear-gradient(to bottom, transparent 74.8%, rgba(255, 255, 255, 0.05) 75%, transparent 75.2%)
          `,
            backgroundSize: "100% 10px, 100% 20px",
          }}></div>
      </div>
    </div>
  );
};

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const [effectSettings, setEffectSettings] = useState({
    enabled: false,
    speed: 15, // Lower = slower, higher = faster (percentage of distance to move each frame)
  });

  // Toggle effect settings
  const toggleEffect = () => {
    setEffectSettings((prev) => ({
      ...prev,
      enabled: !prev.enabled,
    }));
  };

  // Adjust effect speed
  const adjustSpeed = (newSpeed: number) => {
    setEffectSettings((prev) => ({
      ...prev,
      speed: newSpeed,
    }));
  };

  return (
    <footer
      id="contact"
      className="bg-black text-white py-8 pb-16 border-t border-white/10 overflow-hidden">
      <div className="container-fluid mx-auto px-4">
        <RevMaxLogo />
        {/* Rest of the footer */}
        // ... existing footer code ...
      </div>
    </footer>
  );
};

export default Footer;

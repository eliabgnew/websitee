import React, { useEffect, useState } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

const MouseGlowTracker: React.FC = () => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-50 mix-blend-multiply"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          background: 'radial-gradient(circle, rgba(193, 155, 75, 0.15) 0%, transparent 70%)',
          filter: 'blur(40px)',
          transition: 'opacity 0.3s ease',
          opacity: isVisible ? 1 : 0,
        }}
      />
      <div
        className="fixed top-0 left-0 w-32 h-32 pointer-events-none z-40"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
          background: 'radial-gradient(circle, rgba(192, 192, 192, 0.2) 0%, transparent 50%)',
          filter: 'blur(20px)',
          transition: 'opacity 0.3s ease',
          opacity: isVisible ? 1 : 0,
        }}
      />
    </>
  );
};

export default MouseGlowTracker;
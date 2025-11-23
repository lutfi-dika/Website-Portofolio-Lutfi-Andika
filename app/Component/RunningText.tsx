'use client';

import React, { useRef, useEffect } from 'react';

interface RunningTextProps {
  text: string;
  speed?: number; // lebih besar = lebih cepat
  direction?: 'left' | 'right';
  className?: string;
}

const RunningText: React.FC<RunningTextProps> = ({
  text,
  speed = 100,
  direction = 'left',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const textEl = textRef.current;
    if (!container || !textEl) return;

    let pos = 0;
    let requestId: number;

    const containerWidth = container.offsetWidth;
    const textWidth = textEl.scrollWidth;

    const loop = () => {
      if (direction === 'left') {
        pos -= 1;
        if (Math.abs(pos) >= textWidth) pos = containerWidth;
      } else {
        pos += 1;
        if (pos >= containerWidth) pos = -textWidth;
      }
      textEl.style.transform = `translateX(${pos}px)`;
      requestId = requestAnimationFrame(loop);
    };

    const step = () => {
      loop();
    };
    step();

    return () => cancelAnimationFrame(requestId);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden whitespace-nowrap  py-3 ${className}`}
    >
      <div
        ref={textRef}
        className="inline-block text-white font-ariel font-bold text-6xl"
      >
        {/* Duplikasi teks 3x supaya scroll loop mulus */}
        {text} &nbsp; {text} &nbsp; {text} &nbsp;
      </div>
    </div>
  );
};

export default RunningText;

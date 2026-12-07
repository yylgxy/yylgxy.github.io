import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';

interface LiquidCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
  tilt?: boolean;
  id?: string;
}

const SPRING_CONFIG = { stiffness: 260, damping: 24, mass: 0.6 };

/**
 * Apple Liquid Glass Bento card with pointer specular spotlight and subtle 3D spring tilt on fine pointers.
 */
export function LiquidCard({
  children,
  className = '',
  onClick,
  delay = 0,
  tilt = true,
  id,
}: LiquidCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const rotateX = useSpring(0, SPRING_CONFIG);
  const rotateY = useSpring(0, SPRING_CONFIG);

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.85), rgba(148, 197, 255, 0.14) 38%, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      rotateX.set(-py * 4);
      rotateY.set(px * 4);
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
    rotateX.set(0);
    rotateY.set(0);
  };

  const interactiveProps = onClick
    ? {
        role: 'button' as const,
        tabIndex: 0,
        onClick,
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        },
        whileTap: { scale: 0.985 },
      }
    : {};

  return (
    <motion.div
      id={id}
      ref={cardRef}
      initial={{ opacity: 0, y: 20, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformPerspective: 1100,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden rounded-[26px] sm:rounded-[30px] liquid-glass transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(37,99,235,0.12),0_20px_42px_-16px_rgba(15,23,42,0.12)] ${
        onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50' : ''
      } ${className}`}
      {...interactiveProps}
    >
      {/* Pointer specular glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

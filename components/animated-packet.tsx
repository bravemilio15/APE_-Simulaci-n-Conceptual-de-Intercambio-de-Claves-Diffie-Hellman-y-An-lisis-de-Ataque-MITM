'use client';

import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

interface AnimatedPacketProps {
  value: number;
  from: 'alice' | 'bob' | 'mallory';
  to: 'alice' | 'bob' | 'mallory';
  show: boolean;
  label: string;
  isIntercepted?: boolean;
}

export function AnimatedPacket({ value, from, to, show, label, isIntercepted }: AnimatedPacketProps) {
  if (!show) return null;

  const getColor = (participant: string) => {
    if (participant === 'alice') return 'rgb(59, 130, 246)';
    if (participant === 'bob') return 'rgb(16, 185, 129)';
    return 'rgb(239, 68, 68)';
  };

  const getPosition = (participant: string) => {
    if (participant === 'alice') return '15%';
    if (participant === 'bob') return '85%';
    return '50%';
  };

  const fromPos = getPosition(from);
  const toPos = getPosition(to);
  const color = getColor(from);

  return (
    <motion.div
      initial={{ left: fromPos, opacity: 0, scale: 0.8 }}
      animate={{ 
        left: toPos, 
        opacity: 1, 
        scale: 1,
      }}
      transition={{ 
        duration: 1.5, 
        ease: 'easeInOut',
        opacity: { duration: 0.3 }
      }}
      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10"
    >
      <motion.div
        animate={isIntercepted ? { 
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0]
        } : {}}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div 
          className="p-4 rounded-xl border-2 shadow-xl backdrop-blur-sm"
          style={{ 
            backgroundColor: `${color}20`,
            borderColor: color,
            boxShadow: `0 0 20px ${color}40`
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Lock className="w-4 h-4" style={{ color }} />
            <span className="text-xs font-semibold" style={{ color }}>{label}</span>
          </div>
          <div className="text-lg font-mono font-bold text-foreground">{value}</div>
        </div>
        {isIntercepted && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-xs font-bold"
          >
            !
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

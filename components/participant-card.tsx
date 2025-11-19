'use client';

import { motion } from 'framer-motion';

interface ParticipantCardProps {
  name: string;
  color: 'alice' | 'bob' | 'mallory';
  secret: number;
  publicValue?: number;
  sharedKey?: number;
  calculations?: string[];
}

export function ParticipantCard({
  name,
  color,
  secret,
  publicValue,
  sharedKey,
  calculations = [],
}: ParticipantCardProps) {
  const colorClasses = {
    alice: 'border-blue-500 bg-blue-950/20',
    bob: 'border-emerald-500 bg-emerald-950/20',
    mallory: 'border-red-500 bg-red-950/20',
  };

  const textColorClasses = {
    alice: 'text-blue-400',
    bob: 'text-emerald-400',
    mallory: 'text-red-400',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-6 rounded-xl border-2 ${colorClasses[color]} space-y-4`}
    >
      <h2 className={`text-2xl font-bold ${textColorClasses[color]}`}>{name}</h2>
      
      <div className="space-y-3">
        <div className="p-3 rounded-lg bg-background/50 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Secreto Privado</p>
          <p className="text-lg font-mono font-semibold">{secret}</p>
        </div>

        {publicValue !== undefined && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="p-3 rounded-lg bg-background/50 border border-border"
          >
            <p className="text-xs text-muted-foreground mb-1">Valor Público</p>
            <p className="text-lg font-mono font-semibold">{publicValue}</p>
          </motion.div>
        )}

        {sharedKey !== undefined && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="p-3 rounded-lg bg-background/50 border border-primary relative overflow-hidden"
          >
            <motion.div
              animate={{ 
                x: ['-100%', '100%'],
              }}
              transition={{ 
                duration: 2,
                repeat: 2,
                ease: 'linear'
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
            />
            <p className="text-xs text-muted-foreground mb-1">Clave Compartida</p>
            <p className="text-lg font-mono font-semibold text-primary">{sharedKey}</p>
          </motion.div>
        )}

        {calculations.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="p-3 rounded-lg bg-background/30 space-y-1"
          >
            <p className="text-xs text-muted-foreground mb-2">Cálculos:</p>
            {calculations.map((calc, i) => (
              <motion.p 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="text-xs font-mono text-muted-foreground"
              >
                {calc}
              </motion.p>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

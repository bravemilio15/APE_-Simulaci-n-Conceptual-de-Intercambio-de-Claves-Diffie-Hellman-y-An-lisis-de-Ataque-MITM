'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ParticipantDisplayState } from '@/types';
import { DHCalculations } from '@/lib/diffie-hellman';

interface ParticipantCardProps {
  name: 'Alice' | 'Bob' | 'Mallory';
  color: 'alice' | 'bob' | 'mallory';
  secret: number;
  displayState: Partial<ParticipantDisplayState>;
  calculations: DHCalculations;
  isAttackMode: boolean;
  p: number;
  g: number;
}

export function ParticipantCard({
  name,
  color,
  secret,
  displayState,
  calculations,
  isAttackMode,
  p,
  g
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

  const { 
    showSecret, 
    showPublicValue, 
    showReceivedValue, 
    showSharedKey, 
    highlight, 
    showCalculation 
  } = displayState;

  const getPublicValue = () => {
    if (name === 'Alice') return calculations.alicePublic;
    if (name === 'Bob') return calculations.bobPublic;
    if (name === 'Mallory') return calculations.malloryPublicForAlice; // Or ForBob, they are the same
    return 0;
  }

  const getSharedKey = () => {
    if (name === 'Alice') return calculations.aliceShared;
    if (name === 'Bob') return calculations.bobShared;
    if (name === 'Mallory') return `con Alice: ${calculations.mallorySharedWithAlice}, con Bob: ${calculations.mallorySharedWithBob}`;
    return 0;
  }
  
  const getReceivedValue = () => {
    if (showReceivedValue === 'A') return calculations.alicePublic;
    if (showReceivedValue === 'B') return calculations.bobPublic;
    if (showReceivedValue === 'M') return calculations.malloryPublicForAlice;
    return null;
  }
  
  const calculationStrings = () => {
    const pubVal = getPublicValue();
    const secretChar = name === 'Alice' ? 'a' : name === 'Bob' ? 'b' : 'm';
    const pubChar = name === 'Alice' ? 'A' : name === 'Bob' ? 'B' : 'M';
    
    if (showCalculation === 'public') {
      return [
        `${pubChar} = G^${secretChar} mod P`,
        `${pubChar} = ${g}^${secret} mod ${p} = ${pubVal}`
      ]
    }
    
    if (showCalculation === 'shared') {
      const receivedChar = showReceivedValue;
      const receivedVal = getReceivedValue();

      if (name === 'Mallory') {
        return [
          `K_A = A^m mod P = ${calculations.mallorySharedWithAlice}`,
          `K_B = B^m mod P = ${calculations.mallorySharedWithBob}`
        ]
      }
      
      return [
          `K = ${receivedChar}^${secretChar} mod P`,
          `K = ${receivedVal}^${secret} mod ${p} = ${getSharedKey()}`
      ]
    }
    
    return [];
  }

  return (
    <motion.div 
      animate={{
        scale: highlight ? 1.03 : 1,
        boxShadow: highlight ? `0px 0px 20px 0px ${colorClasses[color].replace('border-', 'shadow-')}` : '0px 0px 0px 0px rgba(0,0,0,0)',
      }}
      transition={{ duration: 0.5 }}
      className={`p-6 rounded-xl border-2 ${colorClasses[color]} space-y-4 min-h-[350px]`}
    >
      <h2 className={`text-2xl font-bold ${textColorClasses[color]}`}>{name}</h2>
      
      <div className="space-y-3">
        <AnimatePresence>
          {showSecret && (
            <motion.div
              key="secret"
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="p-3 rounded-lg bg-background/50 border border-border"
            >
              <p className="text-xs text-muted-foreground mb-1">Secreto Privado ({name === 'Alice' ? 'a' : name === 'Bob' ? 'b' : 'm'})</p>
              <p className="text-lg font-mono font-semibold">{secret}</p>
            </motion.div>
          )}

          {showPublicValue && (
            <motion.div 
              key="public"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="p-3 rounded-lg bg-background/50 border border-border"
            >
              <p className="text-xs text-muted-foreground mb-1">Valor Público ({name === 'Alice' ? 'A' : name === 'Bob' ? 'B' : 'M'})</p>
              <p className="text-lg font-mono font-semibold">{getPublicValue()}</p>
            </motion.div>
          )}

          {showReceivedValue && (
            <motion.div 
              key="received"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="p-3 rounded-lg bg-background/50 border border-dashed border-muted-foreground"
            >
              <p className="text-xs text-muted-foreground mb-1">Valor Recibido ({showReceivedValue})</p>
              <p className="text-lg font-mono font-semibold">{getReceivedValue()}</p>
            </motion.div>
          )}

          {showSharedKey && (
            <motion.div 
              key="shared-key"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="p-3 rounded-lg bg-background/50 border border-primary relative overflow-hidden"
            >
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
              />
              <p className="text-xs text-muted-foreground mb-1">Clave Compartida (K)</p>
              <p className="text-lg font-mono font-semibold text-primary">{getSharedKey()}</p>
            </motion.div>
          )}
          
          {showCalculation && (
            <motion.div 
              key="calculation"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="p-3 rounded-lg bg-background/30 space-y-1"
            >
              <p className="text-xs text-muted-foreground mb-2">Cálculos:</p>
              {calculationStrings().map((calc, i) => (
                <motion.p 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.2 + 0.2 }}
                  className="text-sm font-mono text-muted-foreground"
                >
                  {calc}
                </motion.p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

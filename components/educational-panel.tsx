'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronDown, ChevronUp, Info, ShieldCheck, ShieldAlert } from 'lucide-react';

export function EducationalPanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-md">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 bg-card border border-border rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="p-4 border-b border-border bg-muted/50 flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                Cómo Funciona Diffie-Hellman
              </h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
              <section className="space-y-2">
                <h4 className="font-medium text-primary flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  El Concepto Principal
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Diffie-Hellman permite a dos partes establecer un secreto compartido a través de un canal inseguro. 
                  Incluso si alguien escucha toda la conversación, no puede determinar la clave secreta.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-medium text-emerald-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  Por Qué Es Seguro
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  La seguridad se basa en el <strong>Problema del Logaritmo Discreto</strong>. 
                  Si bien es fácil calcular $g^a \mod p$, es computacionalmente muy difícil encontrar $a$ si solo se conocen $g$, $p$, y el resultado.
                </p>
              </section>

              <section className="space-y-2">
                <h4 className="font-medium text-destructive flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" />
                  La Vulnerabilidad
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Diffie-Hellman no autentica a los participantes. Esto lo hace vulnerable a ataques de 
                  <strong> Man-in-the-Middle (MITM)</strong> donde un atacante intercepta el intercambio de claves 
                  y establece claves separadas con cada parte.
                </p>
              </section>

              <div className="p-3 bg-muted/30 rounded-lg text-xs font-mono space-y-1">
                <p className="font-bold text-muted-foreground mb-2">Fórmula Matemática:</p>
                <p>Alice: $K = (g^b)^a \mod p$</p>
                <p>Bob:   $K = (g^a)^b \mod p$</p>
                <p className="text-primary mt-2">Resultado: $g^{ab} \mod p$</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        layout
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-colors font-medium"
      >
        <BookOpen className="w-5 h-5" />
        {isOpen ? 'Cerrar Guía' : 'Aprender Más'}
        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
      </motion.button>
    </div>
  );
}

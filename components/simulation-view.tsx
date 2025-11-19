'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SimulationConfig } from '@/types';
import { calculateDH, DHCalculations } from '@/lib/diffie-hellman';
import { normalModeSteps, attackModeSteps } from '@/lib/simulation-steps';
import { ParticipantCard } from './participant-card';
import { StepControls } from './step-controls';
import { AnimatedPacket } from './animated-packet';
import { EducationalPanel } from './educational-panel';
import { ArrowLeft } from 'lucide-react';

interface SimulationViewProps {
  config: SimulationConfig;
  onBack: () => void;
}

export function SimulationView({ config, onBack }: SimulationViewProps) {
  const [calculations, setCalculations] = useState<DHCalculations | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const isAttackMode = config.mode === 'attack';
  const steps = isAttackMode ? attackModeSteps : normalModeSteps;
  const currentStepData = steps[currentStep];

  useEffect(() => {
    const result = calculateDH(
      config.p,
      config.g,
      config.aliceSecret,
      config.bobSecret,
      config.mallorySecret,
      config.mode === 'attack'
    );
    setCalculations(result);
    setCurrentStep(0);
    setIsPlaying(false);
  }, [config]);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 2500); // Increased delay for better visualization
      return () => clearTimeout(timer);
    } else if (isPlaying && currentStep >= steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, steps.length]);

  if (!calculations) return null;

  const { alice: aliceState, bob: bobState, mallory: malloryState, packet } = currentStepData;

  const getPacketValue = (label: string) => {
    if (label === 'A') return calculations.alicePublic;
    if (label === 'B') return calculations.bobPublic;
    if (label.includes('M')) return isAttackMode ? calculations.malloryPublicForBob! : 0;
    return 0;
  }

  const finalStep = currentStep === steps.length - 1;

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            {isAttackMode ? 'Simulación de Ataque MITM' : 'Intercambio Normal Diffie-Hellman'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            P = {config.p}, G = {config.g}
          </p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a Configuración
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentStep}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="p-6 rounded-xl border-2 border-primary/20 bg-primary/5 min-h-[100px]"
        >
          <h2 className="text-xl font-bold mb-2">{currentStepData.title}</h2>
          <p className="text-muted-foreground">{currentStepData.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="relative min-h-[420px]">
        {/* Animated Packets Layer */}
        <div className="absolute inset-0 pointer-events-none" style={{ height: '400px' }}>
          <AnimatePresence>
            {packet?.visible && (
              <AnimatedPacket
                key={`${packet.from}-${packet.to}-${currentStep}`}
                value={getPacketValue(packet.label)}
                from={packet.from}
                to={packet.to}
                show={packet.visible}
                label={packet.label}
                isIntercepted={packet.intercepted}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ParticipantCard
            name="Alice"
            color="alice"
            secret={config.aliceSecret}
            calculations={calculations}
            displayState={aliceState}
            isAttackMode={isAttackMode}
            p={config.p}
            g={config.g}
          />

          {isAttackMode ? (
            <ParticipantCard
              name="Mallory"
              color="mallory"
              secret={config.mallorySecret}
              calculations={calculations}
              displayState={malloryState}
              isAttackMode={isAttackMode}
              p={config.p}
              g={config.g}
            />
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center p-6 rounded-xl border-2 border-dashed border-muted-foreground/20"
            >
              <div className="text-center space-y-2">
                <div className="text-4xl">🔐</div>
                <p className="text-sm text-muted-foreground">Canal Seguro</p>
                <p className="text-xs text-muted-foreground/60">
                  Sin interferencia
                </p>
              </div>
            </motion.div>
          )}

          <ParticipantCard
            name="Bob"
            color="bob"
            secret={config.bobSecret}
            calculations={calculations}
            displayState={bobState}
            isAttackMode={isAttackMode}
            p={config.p}
            g={config.g}
          />
        </div>
      </div>

      <StepControls
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onPlayPause={handlePlayPause}
        onReset={handleReset}
      />

      <AnimatePresence>
        {finalStep && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="p-6 rounded-xl border-2 border-border bg-card text-center"
          >
            {isAttackMode ? (
              calculations.aliceShared !== calculations.bobShared ? (
                <div className="space-y-2">
                  <p className="text-2xl font-bold text-destructive">⚠️ ¡Las Claves No Coinciden!</p>
                  <p className="text-muted-foreground">
                    Clave de Alice: {calculations.aliceShared} | Clave de Bob: {calculations.bobShared}
                  </p>
                  <p className="text-sm">
                    Mallory ha establecido una clave con Alice ({calculations.mallorySharedWithAlice}) 
                    y otra con Bob ({calculations.mallorySharedWithBob}), interceptando la comunicación.
                  </p>
                </div>
              ) : null
            ) : calculations.aliceShared === calculations.bobShared ? (
              <div className="space-y-2">
                <p className="text-2xl font-bold text-emerald-500">✓ ¡Clave Segura Establecida!</p>
                <p className="text-muted-foreground">
                  Tanto Alice como Bob tienen la misma clave compartida: {calculations.aliceShared}
                </p>
              </div>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>

      <EducationalPanel />
    </div>
  );
}

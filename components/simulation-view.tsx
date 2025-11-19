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
  }, [config]);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (currentStep === steps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, steps.length]);

  if (!calculations) return null;

  const showAlicePublic = currentStepData.showAlicePublic;
  const showBobPublic = currentStepData.showBobPublic;
  const showAliceShared = currentStepData.showAliceShared;
  const showBobShared = currentStepData.showBobShared;
  const showMalloryPublic = currentStepData.showMalloryPublic;
  const showMalloryShared = currentStepData.showMalloryShared;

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
          className="p-6 rounded-xl border-2 border-primary/20 bg-primary/5"
        >
          <h2 className="text-xl font-bold mb-2">{currentStepData.title}</h2>
          <p className="text-muted-foreground">{currentStepData.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="relative">
        {/* Animated Packets Layer */}
        <div className="absolute inset-0 pointer-events-none" style={{ height: '400px' }}>
          <AnimatePresence>
            {/* Show packets during exchange step (step 2) */}
            {currentStep === 2 && !isAttackMode && (
              <>
                <AnimatedPacket
                  key="alice-to-bob"
                  value={calculations.alicePublic}
                  from="alice"
                  to="bob"
                  show={true}
                  label="A"
                />
                <AnimatedPacket
                  key="bob-to-alice"
                  value={calculations.bobPublic}
                  from="bob"
                  to="alice"
                  show={true}
                  label="B"
                />
              </>
            )}
            
            {/* Attack mode packets with interception */}
            {currentStep === 2 && isAttackMode && (
              <>
                <AnimatedPacket
                  key="alice-to-mallory"
                  value={calculations.alicePublic}
                  from="alice"
                  to="mallory"
                  show={true}
                  label="A (interceptado)"
                  isIntercepted={true}
                />
                <AnimatedPacket
                  key="mallory-to-bob"
                  value={calculations.malloryPublicForBob!}
                  from="mallory"
                  to="bob"
                  show={true}
                  label="M (falso)"
                  isIntercepted={true}
                />
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alice */}
          <ParticipantCard
            name="Alice"
            color="alice"
            secret={config.aliceSecret}
            publicValue={showAlicePublic ? calculations.alicePublic : undefined}
            sharedKey={showAliceShared ? calculations.aliceShared : undefined}
            calculations={
              showAlicePublic
                ? [
                    `A = g^a mod p`,
                    `A = ${config.g}^${config.aliceSecret} mod ${config.p} = ${calculations.alicePublic}`,
                    ...(showAliceShared
                      ? [
                          `K = B^a mod p`,
                          `K = ${isAttackMode ? calculations.malloryPublicForAlice : calculations.bobPublic}^${config.aliceSecret} mod ${config.p} = ${calculations.aliceShared}`,
                        ]
                      : []),
                  ]
                : []
            }
          />

          {/* Center - Mallory (Attack Mode) or Channel */}
          {isAttackMode ? (
            <ParticipantCard
              name="Mallory"
              color="mallory"
              secret={config.mallorySecret}
              publicValue={showMalloryPublic ? calculations.malloryPublicForAlice : undefined}
              sharedKey={
                showMalloryShared
                  ? calculations.mallorySharedWithAlice
                  : undefined
              }
              calculations={
                showMalloryPublic
                  ? [
                      `M = g^m mod p`,
                      `M = ${config.g}^${config.mallorySecret} mod ${config.p} = ${calculations.malloryPublicForAlice}`,
                      ...(showMalloryShared
                        ? [
                            `K_A = A^m mod p = ${calculations.mallorySharedWithAlice}`,
                            `K_B = B^m mod p = ${calculations.mallorySharedWithBob}`,
                          ]
                        : []),
                    ]
                  : []
              }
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

          {/* Bob */}
          <ParticipantCard
            name="Bob"
            color="bob"
            secret={config.bobSecret}
            publicValue={showBobPublic ? calculations.bobPublic : undefined}
            sharedKey={showBobShared ? calculations.bobShared : undefined}
            calculations={
              showBobPublic
                ? [
                    `B = g^b mod p`,
                    `B = ${config.g}^${config.bobSecret} mod ${config.p} = ${calculations.bobPublic}`,
                    ...(showBobShared
                      ? [
                          `K = A^b mod p`,
                          `K = ${isAttackMode ? calculations.malloryPublicForBob : calculations.alicePublic}^${config.bobSecret} mod ${config.p} = ${calculations.bobShared}`,
                        ]
                      : []),
                  ]
                : []
            }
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
        {showAliceShared && showBobShared && (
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
                  <p className="text-sm text-muted-foreground">
                    Mallory ha establecido claves separadas con Alice ({calculations.mallorySharedWithAlice}) 
                    y Bob ({calculations.mallorySharedWithBob}), permitiendo la intercepción de todas las comunicaciones.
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

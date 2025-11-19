'use client';

import { useState } from 'react';
import { Shield, ShieldAlert, Play, Settings2, Users, Lock } from 'lucide-react';
import { SimulationConfig, SimulationMode } from '@/types';

interface ConfigScreenProps {
  onStart: (config: SimulationConfig) => void;
}

export function ConfigScreen({ onStart }: ConfigScreenProps) {
  const [config, setConfig] = useState<SimulationConfig>({
    p: 23,
    g: 5,
    aliceSecret: 6,
    bobSecret: 15,
    mallorySecret: 13,
    mode: 'normal',
  });

  const handleStart = () => {
    if (config.p && config.g && config.aliceSecret && config.bobSecret) {
      onStart(config);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-4">
          <Lock className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Simulador Diffie-Hellman
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Explora cómo funciona el intercambio seguro de claves y comprende las vulnerabilidades del ataque Man-in-the-Middle a través de una visualización interactiva.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Public Parameters */}
        <div className="space-y-6 p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Settings2 className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-lg">Parámetros Públicos</h2>
          </div>
          
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Número Primo (P)
              </label>
              <input
                type="number"
                value={config.p}
                onChange={(e) => setConfig({ ...config, p: parseInt(e.target.value) || 0 })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground">Un número primo grande compartido públicamente.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Generador (G)
              </label>
              <input
                type="number"
                value={config.g}
                onChange={(e) => setConfig({ ...config, g: parseInt(e.target.value) || 0 })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground">Una raíz primitiva módulo P.</p>
            </div>
          </div>
        </div>

        {/* Private Secrets */}
        <div className="space-y-6 p-6 rounded-xl border bg-card text-card-foreground shadow-sm">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-lg">Secretos Privados</h2>
          </div>
          
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-blue-400">Secreto de Alice (a)</label>
                <input
                  type="number"
                  value={config.aliceSecret}
                  onChange={(e) => setConfig({ ...config, aliceSecret: parseInt(e.target.value) || 0 })}
                  className="flex h-10 w-full rounded-md border border-blue-500/30 bg-background px-3 py-2 text-sm focus-visible:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-emerald-400">Secreto de Bob (b)</label>
                <input
                  type="number"
                  value={config.bobSecret}
                  onChange={(e) => setConfig({ ...config, bobSecret: parseInt(e.target.value) || 0 })}
                  className="flex h-10 w-full rounded-md border border-emerald-500/30 bg-background px-3 py-2 text-sm focus-visible:ring-emerald-500"
                />
              </div>
            </div>

            <div className={`space-y-2 transition-opacity duration-300 ${config.mode === 'attack' ? 'opacity-100' : 'opacity-50'}`}>
              <label className="text-sm font-medium text-red-400">Secreto de Mallory (m)</label>
              <input
                type="number"
                value={config.mallorySecret}
                onChange={(e) => setConfig({ ...config, mallorySecret: parseInt(e.target.value) || 0 })}
                className="flex h-10 w-full rounded-md border border-red-500/30 bg-background px-3 py-2 text-sm focus-visible:ring-red-500"
              />
              <p className="text-xs text-muted-foreground">Solo se usa en el Modo de Ataque.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Selection */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-center">Selecciona el Modo de Simulación</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <button
            onClick={() => setConfig({ ...config, mode: 'normal' })}
            className={`relative p-6 rounded-xl border-2 text-left transition-all hover:scale-[1.02] ${
              config.mode === 'normal'
                ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${config.mode === 'normal' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">Modo Normal</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Intercambio de claves Diffie-Hellman estándar entre Alice y Bob sin interferencias.
            </p>
          </button>

          <button
            onClick={() => setConfig({ ...config, mode: 'attack' })}
            className={`relative p-6 rounded-xl border-2 text-left transition-all hover:scale-[1.02] ${
              config.mode === 'attack'
                ? 'border-destructive bg-destructive/5 ring-2 ring-destructive/20'
                : 'border-border hover:border-destructive/50'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${config.mode === 'attack' ? 'bg-destructive text-destructive-foreground' : 'bg-muted'}`}>
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">Modo de Ataque</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Ataque Man-in-the-Middle donde Mallory intercepta y manipula el intercambio de claves.
            </p>
          </button>
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <button
          onClick={handleStart}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
        >
          <Play className="w-5 h-5 fill-current" />
          Iniciar Simulación
        </button>
      </div>
    </div>
  );
}

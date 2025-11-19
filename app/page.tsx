'use client';

import { useState } from 'react';
import { ConfigScreen } from '@/components/config-screen';
import { SimulationView } from '@/components/simulation-view';
import { SimulationConfig } from '@/types';

export default function Page() {
  const [config, setConfig] = useState<SimulationConfig | null>(null);

  if (!config) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <ConfigScreen onStart={setConfig} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <SimulationView config={config} onBack={() => setConfig(null)} />
      </div>
    </main>
  );
}

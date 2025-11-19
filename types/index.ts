export type SimulationMode = 'normal' | 'attack';

export interface SimulationConfig {
  p: number;
  g: number;
  aliceSecret: number;
  bobSecret: number;
  mallorySecret: number;
  mode: SimulationMode;
}

export interface ParticipantDisplayState {
  showSecret: boolean;
  showPublicValue: boolean;
  showReceivedValue: 'A' | 'B' | 'M' | null;
  showSharedKey: boolean;
  highlight: boolean;
  showCalculation: 'public' | 'shared' | null;
}

export interface PacketDisplayState {
  from: 'alice' | 'bob' | 'mallory';
  to: 'alice' | 'bob' | 'mallory';
  label: string;
  visible: boolean;
  intercepted?: boolean;
}

export interface SimulationStep {
  id: number;
  title: string;
  description: string;
  alice: Partial<ParticipantDisplayState>;
  bob: Partial<ParticipantDisplayState>;
  mallory: Partial<ParticipantDisplayState>;
  packet?: PacketDisplayState;
}
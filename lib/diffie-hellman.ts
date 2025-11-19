export function modPow(base: number, exponent: number, modulus: number): number {
  if (modulus === 1) return 0;
  let result = 1;
  base = base % modulus;
  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result = (result * base) % modulus;
    }
    exponent = Math.floor(exponent / 2);
    base = (base * base) % modulus;
  }
  return result;
}

export interface DHCalculations {
  alicePublic: number;
  bobPublic: number;
  aliceShared: number;
  bobShared: number;
  malloryPublicForAlice?: number;
  malloryPublicForBob?: number;
  mallorySharedWithAlice?: number;
  mallorySharedWithBob?: number;
}

export function calculateDH(
  p: number,
  g: number,
  aliceSecret: number,
  bobSecret: number,
  mallorySecret?: number,
  isAttack?: boolean
): DHCalculations {
  const alicePublic = modPow(g, aliceSecret, p);
  const bobPublic = modPow(g, bobSecret, p);

  if (isAttack && mallorySecret !== undefined) {
    const malloryPublicForAlice = modPow(g, mallorySecret, p);
    const malloryPublicForBob = modPow(g, mallorySecret, p);
    
    const aliceShared = modPow(malloryPublicForAlice, aliceSecret, p);
    const bobShared = modPow(malloryPublicForBob, bobSecret, p);
    
    const mallorySharedWithAlice = modPow(alicePublic, mallorySecret, p);
    const mallorySharedWithBob = modPow(bobPublic, mallorySecret, p);

    return {
      alicePublic,
      bobPublic,
      aliceShared,
      bobShared,
      malloryPublicForAlice,
      malloryPublicForBob,
      mallorySharedWithAlice,
      mallorySharedWithBob,
    };
  } else {
    const aliceShared = modPow(bobPublic, aliceSecret, p);
    const bobShared = modPow(alicePublic, bobSecret, p);

    return {
      alicePublic,
      bobPublic,
      aliceShared,
      bobShared,
    };
  }
}

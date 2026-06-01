/**
 * Hours Variant Components
 *
 * Dramatic, emotional components for the "20+ Hours Wasted" LinkedIn ad variant.
 * Designed to make viewers STOP scrolling and FEEL the pain of wasted time.
 */

export { MassiveCounter, massiveCounterSchema } from "./MassiveCounter";
export type { MassiveCounterProps } from "./MassiveCounter";

export {
  ParticleSystem,
  particleSystemSchema,
  generateExplosionParticles,
  generateDebrisParticles
} from "./ParticleSystem";
export type { ParticleSystemProps, Particle } from "./ParticleSystem";

export { DestructionTransition, destructionTransitionSchema } from "./DestructionTransition";
export type { DestructionTransitionProps } from "./DestructionTransition";

export { AssemblyAnimation, assemblyAnimationSchema } from "./AssemblyAnimation";
export type { AssemblyAnimationProps } from "./AssemblyAnimation";

export { ReliefCTA, reliefCTASchema } from "./ReliefCTA";
export type { ReliefCTAProps } from "./ReliefCTA";

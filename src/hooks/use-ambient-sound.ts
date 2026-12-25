"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SoundEngine {
  ctx: AudioContext;
  master: GainNode;
  timer: number | null;
  chimeIndex: number;
  active: boolean;
}

const PAD_VOICES = [
  { frequency: 130.81, gain: 0.07, type: "sine" as OscillatorType, pan: -0.35 },
  { frequency: 196.0, gain: 0.048, type: "triangle" as OscillatorType, pan: 0.3 },
  { frequency: 261.63, gain: 0.042, type: "sine" as OscillatorType, pan: -0.18 },
  { frequency: 329.63, gain: 0.038, type: "sine" as OscillatorType, pan: 0.24 },
  { frequency: 392.0, gain: 0.03, type: "sine" as OscillatorType, pan: -0.08 },
  { frequency: 587.33, gain: 0.018, type: "sine" as OscillatorType, pan: 0.42 },
];

const CHIME_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

const MASTER_LEVEL = 0.2;

function createReverb(ctx: AudioContext): ConvolverNode {
  const length = Math.floor(ctx.sampleRate * 3.2);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let sample = 0; sample < length; sample += 1) {
      const decay = Math.pow(1 - sample / length, 2.7);
      data[sample] = (Math.random() * 2 - 1) * decay;
    }
  }
  const convolver = ctx.createConvolver();
  convolver.buffer = impulse;
  return convolver;
}

function createEngine(): SoundEngine | null {
  if (typeof window === "undefined") return null;
  const AudioCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;

  const ctx = new AudioCtor();
  const master = ctx.createGain();
  master.gain.value = 0.0001;
  master.connect(ctx.destination);

  const dry = ctx.createGain();
  dry.gain.value = 0.82;
  dry.connect(master);

  const reverb = createReverb(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.38;
  reverb.connect(wet);
  wet.connect(master);

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 980;
  padFilter.Q.value = 0.45;
  padFilter.connect(dry);
  padFilter.connect(reverb);

  PAD_VOICES.forEach((voice, index) => {
    const oscillator = ctx.createOscillator();
    oscillator.type = voice.type;
    oscillator.frequency.value = voice.frequency;
    oscillator.detune.value = index % 2 === 0 ? -3 : 4;

    const voiceGain = ctx.createGain();
    voiceGain.gain.value = voice.gain;

    const breath = ctx.createOscillator();
    breath.frequency.value = 0.045 + index * 0.012;
    const breathDepth = ctx.createGain();
    breathDepth.gain.value = voice.gain * 0.42;
    breath.connect(breathDepth);
    breathDepth.connect(voiceGain.gain);

    let tail: AudioNode = voiceGain;
    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.value = voice.pan;
      voiceGain.connect(panner);
      tail = panner;
    }
    tail.connect(padFilter);

    oscillator.start();
    breath.start();
  });

  const engine: SoundEngine = {
    ctx,
    master,
    timer: null,
    chimeIndex: 0,
    active: false,
  };

  const playChime = () => {
    if (!engine.active || ctx.state !== "running") return;
    const now = ctx.currentTime + 0.05;
    const note =
      CHIME_NOTES[(engine.chimeIndex * 3 + 1) % CHIME_NOTES.length];
    engine.chimeIndex += 1;

    [1, 2.005].forEach((multiple, partial) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = note * multiple;
      const envelope = ctx.createGain();
      envelope.gain.setValueAtTime(0.0001, now);
      envelope.gain.exponentialRampToValueAtTime(
        partial === 0 ? 0.085 : 0.02,
        now + 0.035,
      );
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + 4.6);
      oscillator.connect(envelope);
      envelope.connect(dry);
      envelope.connect(reverb);
      oscillator.start(now);
      oscillator.stop(now + 4.8);
    });
  };

  engine.timer = window.setInterval(playChime, 6200);
  window.setTimeout(playChime, 1700);

  return engine;
}

function disposeEngine(engine: SoundEngine) {
  if (engine.timer !== null) window.clearInterval(engine.timer);
  engine.active = false;
  void engine.ctx.close().catch(() => undefined);
}

export function useAmbientSound() {
  const [enabled, setEnabled] = useState(false);
  const [supported, setSupported] = useState(true);
  const engineRef = useRef<SoundEngine | null>(null);

  useEffect(() => {
    const AudioCtor =
      typeof window !== "undefined"
        ? window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext
        : undefined;
    if (!AudioCtor) setSupported(false);
    return () => {
      const engine = engineRef.current;
      engineRef.current = null;
      if (engine) disposeEngine(engine);
    };
  }, []);

  const toggle = useCallback(async () => {
    if (!supported) return;
    let engine = engineRef.current;
    if (!engine) {
      engine = createEngine();
      if (!engine) {
        setSupported(false);
        return;
      }
      engineRef.current = engine;
    }

    if (engine.active) {
      engine.active = false;
      const now = engine.ctx.currentTime;
      engine.master.gain.cancelScheduledValues(now);
      engine.master.gain.setValueAtTime(
        Math.max(0.0001, engine.master.gain.value),
        now,
      );
      engine.master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      window.setTimeout(() => {
        if (engineRef.current === engine && !engine.active) {
          void engine.ctx.suspend().catch(() => undefined);
        }
      }, 620);
      setEnabled(false);
      return;
    }

    try {
      await engine.ctx.resume();
    } catch {
      return;
    }
    engine.active = true;
    const now = engine.ctx.currentTime;
    engine.master.gain.cancelScheduledValues(now);
    engine.master.gain.setValueAtTime(
      Math.max(0.0001, engine.master.gain.value),
      now,
    );
    engine.master.gain.linearRampToValueAtTime(MASTER_LEVEL, now + 1.4);
    setEnabled(true);
  }, [supported]);

  return { enabled, supported, toggle };
}

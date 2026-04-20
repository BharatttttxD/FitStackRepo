/**
 * =========================================================================
 * COMPONENT EXPLANATION FOR BEGINNERS:
 * This 'BreatheExercise.jsx' is the core of the Stress Relief app.
 * It does three massive things:
 * 1. Manages a timer and sequences for various breathing patterns (Box, 4-7-8).
 * 2. Connects to your browser's Web Audio API to dynamically generate 
 *    soothing wind-like sounds that swell and fade without needing MP3s.
 * 3. Syncs your completed sessions beautifully back to the 'server.js' API.
 * =========================================================================
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import './StressRelief.css';

/* ─── EXERCISES DATA ─── */
const EXERCISES = [
  {
    id: 'box-breathing',
    name: 'Box Breathing',
    icon: '🫁',
    description: 'Equal inhale, hold, exhale, rest — calms the nervous system.',
    phases: [
      { name: 'Inhale', duration: 4, class: 'inhale' },
      { name: 'Hold', duration: 4, class: 'hold' },
      { name: 'Exhale', duration: 4, class: 'exhale' },
      { name: 'Rest', duration: 4, class: 'rest' }
    ]
  },
  {
    id: '478-breathing',
    name: '4-7-8 Breathing',
    icon: '🌙',
    description: 'Relaxation technique to reduce anxiety and aid sleep.',
    phases: [
      { name: 'Inhale', duration: 4, class: 'inhale' },
      { name: 'Hold', duration: 7, class: 'hold' },
      { name: 'Exhale', duration: 8, class: 'exhale' }
    ]
  },
  {
    id: 'deep-breathing',
    name: 'Deep Breathing',
    icon: '🌊',
    description: 'Slow, deep breaths to activate the parasympathetic system.',
    phases: [
      { name: 'Inhale', duration: 5, class: 'inhale' },
      { name: 'Exhale', duration: 5, class: 'exhale' }
    ]
  },
  {
    id: 'energizing-breath',
    name: 'Energizing Breath',
    icon: '⚡',
    description: 'Quick inhales with long exhales to boost alertness.',
    phases: [
      { name: 'Inhale', duration: 2, class: 'inhale' },
      { name: 'Hold', duration: 1, class: 'hold' },
      { name: 'Exhale', duration: 4, class: 'exhale' }
    ]
  },
  {
    id: 'body-scan',
    name: 'Body Scan',
    icon: '🧘',
    description: 'Progressive relaxation from head to toe, releasing tension.',
    phases: [
      { name: 'Inhale', duration: 6, class: 'inhale' },
      { name: 'Exhale', duration: 6, class: 'exhale' }
    ]
  },
  {
    id: 'calm-reset',
    name: 'Calm Reset',
    icon: '🍃',
    description: 'A gentle pattern to clear your mind between tasks.',
    phases: [
      { name: 'Inhale', duration: 3, class: 'inhale' },
      { name: 'Hold', duration: 3, class: 'hold' },
      { name: 'Exhale', duration: 6, class: 'exhale' }
    ]
  }
];

/* ─── CUSTOM SOUND ENGINE (Creating peaceful sounds from scratch) ─── */
/*
 * We don't use MP3 files here because they can sound repetitive.
 * Instead, this uses the browser's built-in "Web Audio API" to synthesize
 * deep, warm tones (like a gentle hum) and soft wind-like noise.
 * It controls the volume so the sound swells very slowly over time.
 */
const useCalmSounds = () => {
  const audioCtxRef = useRef(null);
  const activeNodesRef = useRef([]);
  const enabledRef = useRef(true);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  // Gently fades out all actively playing sounds over 2 seconds so they don't stop abruptly
  const stopAll = useCallback(() => {
    activeNodesRef.current.forEach((node) => {
      try {
        const now = node.gain.context.currentTime;
        node.gain.gain.cancelScheduledValues(now);
        node.gain.gain.setValueAtTime(node.gain.gain.value, now);
        node.gain.gain.exponentialRampToValueAtTime(0.0001, now + 2);
        if (node.osc) node.osc.stop(now + 2.2);
        if (node.source) node.source.stop(now + 2.2);
      } catch (e) { /* already stopped */ }
    });
    activeNodesRef.current = [];
  }, []);

  // Creates a warm, filtered pad — the core building block
  // Uses two slightly detuned oscillators + low-pass filter for warmth
  const playPad = useCallback((frequency, duration, maxVol = 0.25) => {
    if (!enabledRef.current) return;
    const ctx = getCtx();
    const now = ctx.currentTime;
    const fadeIn = Math.min(duration * 0.4, 2.5);  // Slow 2.5s fade-in
    const fadeOut = Math.min(duration * 0.4, 2.5);  // Slow 2.5s fade-out

    // Two simple sound waves playing together, one slightly off-pitch for a "warm" effect
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(frequency, now);
    osc2.frequency.setValueAtTime(frequency + 1.5, now); // Slight detune for warmth

    // Low-pass filter to remove any harshness
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, now);
    filter.Q.setValueAtTime(0.7, now);

    // The volume control: Starts completely silent, slowly grows loud, then fades out slowly
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(maxVol, now + fadeIn);
    gain.gain.setValueAtTime(maxVol, now + duration - fadeOut);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Connect: oscillators → filter → gain → output
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.1);
    osc2.stop(now + duration + 0.1);

    activeNodesRef.current.push({ gain, osc: osc1 });
    activeNodesRef.current.push({ gain, osc: osc2 });

    osc1.onended = () => {
      activeNodesRef.current = activeNodesRef.current.filter(n => n.osc !== osc1);
    };
    osc2.onended = () => {
      activeNodesRef.current = activeNodesRef.current.filter(n => n.osc !== osc2);
    };
  }, [getCtx]);

  // Soft wind/breeze texture using filtered white noise
  const playBreeze = useCallback((duration, maxVol = 0.12) => {
    if (!enabledRef.current) return;
    const ctx = getCtx();
    const now = ctx.currentTime;
    const fadeIn = Math.min(duration * 0.35, 2);
    const fadeOut = Math.min(duration * 0.35, 2);

    // Generate white noise buffer
    const bufferSize = ctx.sampleRate * Math.ceil(duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1);
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    // Heavy low-pass filter → sounds like a soft breeze, not static
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    filter.Q.setValueAtTime(0.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(maxVol, now + fadeIn);
    gain.gain.setValueAtTime(maxVol, now + duration - fadeOut);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(now);
    source.stop(now + duration + 0.1);

    activeNodesRef.current.push({ gain, source });

    source.onended = () => {
      activeNodesRef.current = activeNodesRef.current.filter(n => n.source !== source);
    };
  }, [getCtx]);

  /* ─── Playing specific sounds for each breathing phase ─── */

  // Inhale Phase: Rising warm hum + gentle breeze (Mimicking the drawing of breath)
  const playInhale = useCallback(() => {
    playPad(174, 5, 0.25);        // F3 — deep, grounding
    playPad(261, 5, 0.15);        // C4 — soft harmony
    playBreeze(4, 0.1);
  }, [playPad, playBreeze]);

  // Exhale Phase: Lower, relaxing hum + softer breeze (Mimicking releasing tension)
  const playExhale = useCallback(() => {
    playPad(146, 6, 0.2);         // D3 — warm, settling
    playPad(220, 6, 0.12);        // A3 — gentle resolution
    playBreeze(5, 0.08);
  }, [playPad, playBreeze]);

  // Hold Phase: A single, extremely quiet continuous sound (Promoting stillness)
  const playHold = useCallback(() => {
    playPad(196, 5, 0.15);        // G3 — calm, neutral
  }, [playPad]);

  // Session start: gentle swell that slowly blooms
  const playSessionStart = useCallback(() => {
    if (!enabledRef.current) return;
    playPad(131, 4, 0.2);         // C3 — grounding base
    setTimeout(() => playPad(196, 3.5, 0.18), 800);  // G3
    setTimeout(() => playPad(262, 3, 0.15), 1500);    // C4 — gentle bloom
    playBreeze(4, 0.08);
  }, [playPad, playBreeze]);

  // Session end: slow descending warmth that fades to silence
  const playSessionEnd = useCallback(() => {
    if (!enabledRef.current) return;
    playPad(262, 4, 0.18);        // C4
    setTimeout(() => playPad(196, 4.5, 0.2), 600);   // G3 — settling down
    setTimeout(() => playPad(131, 5, 0.22), 1200);   // C3 — deep rest
    playBreeze(5, 0.06);
  }, [playPad, playBreeze]);

  const setEnabled = useCallback((val) => {
    enabledRef.current = val;
    if (!val) stopAll();
  }, [stopAll]);

  return { playInhale, playExhale, playHold, playSessionStart, playSessionEnd, stopAll, setEnabled };
};

/* ─── COMPONENT ─── */
const BreatheExercise = () => {
  const [selectedExercise, setSelectedExercise] = useState(EXERCISES[0]);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXERCISES[0].phases[0].duration);
  const [isActive, setIsActive] = useState(false);
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const sounds = useCalmSounds();
  const prevPhaseRef = useRef(null);

  /* Play sound on phase change */
  useEffect(() => {
    if (!isActive) return;

    const currentPhase = selectedExercise.phases[phaseIndex];
    if (prevPhaseRef.current !== phaseIndex) {
      prevPhaseRef.current = phaseIndex;

      switch (currentPhase.class) {
        case 'inhale':
          sounds.playInhale();
          break;
        case 'exhale':
          sounds.playExhale();
          break;
        case 'hold':
        case 'rest':
          sounds.playHold();
          break;
        default:
          break;
      }
    }
  }, [isActive, phaseIndex, selectedExercise, sounds]);

  /* TIMER LOGIC: Reduces the time left by 1 every second. When it hits 0, jumps to next phase. */
  useEffect(() => {
    let timer = null;
    const phases = selectedExercise.phases;

    if (isActive) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const nextIndex = (phaseIndex + 1) % phases.length;
            if (nextIndex === 0) setCyclesCompleted(c => c + 1);
            setPhaseIndex(nextIndex);
            return phases[nextIndex].duration;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phaseIndex, selectedExercise]);

  /* CLOUD LOGIC: When the user hits stop, send their tracked data securely to the backend */
  const handleStopSession = async () => {
    setIsActive(false);
    sounds.stopAll();
    sounds.playSessionEnd();
    prevPhaseRef.current = null;

    if (cyclesCompleted > 0) {
      setShowSummary(true);
      const totalTime = cyclesCompleted * (selectedExercise.phases.reduce((a, b) => a + b.duration, 0));

      try {
        await fetch('http://localhost:5000/api/wellness/log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            exerciseName: selectedExercise.name,
            cyclesCompleted: cyclesCompleted,
            totalSeconds: totalTime
          }),
        });
        console.log("✅ Data synced to Cloud!");
      } catch (err) {
        console.error("❌ Sync failed:", err);
      }
    }
  };

  const handleStartSession = () => {
    setIsActive(true);
    prevPhaseRef.current = null;
    sounds.playSessionStart();
  };

  const handleSelectExercise = (ex) => {
    setSelectedExercise(ex);
    setIsActive(false);
    setPhaseIndex(0);
    setTimeLeft(ex.phases[0].duration);
    setCyclesCompleted(0);
    sounds.stopAll();
    prevPhaseRef.current = null;
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sounds.setEnabled(next);
  };

  return (
    <div className="wellness-layout">
      {/* SIDEBAR: The list of different breathing exercises on the left side of the screen */}
      <div className="exercise-sidebar">
        <h2>Exercises</h2>
        <div className="exercise-grid">
          {EXERCISES.map((ex) => (
            <button
              key={ex.id}
              className={`exercise-option ${selectedExercise.id === ex.id ? 'active' : ''}`}
              onClick={() => handleSelectExercise(ex)}
            >
              <span className="ex-icon">{ex.icon}</span>
              <div className="ex-info">
                <strong>{ex.name}</strong>
                <p>{ex.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* MAIN DISPLAY: The right side of the screen containing the pulsating circle */}
      <div className="main-display">
        <button className="sound-toggle" onClick={handleToggleSound}>
          <span className="sound-icon">{soundEnabled ? '🔔' : '🔕'}</span>
          {soundEnabled ? 'Sound On' : 'Sound Off'}
        </button>

        <div className="wellness-card">
          <h1>{selectedExercise.name}</h1>

          <div className={`breathing-circle ${isActive ? selectedExercise.phases[phaseIndex].class : ''}`}>
            <div className="timer-display">{timeLeft}s</div>
            <div className="phase-name">
              {isActive ? selectedExercise.phases[phaseIndex].name : 'Ready?'}
            </div>
          </div>

          <div className="stats-row">
            <span>Cycles: <strong>{cyclesCompleted}</strong></span>
          </div>

          <button
            className={`session-toggle ${isActive ? 'stop' : 'start'}`}
            onClick={isActive ? handleStopSession : handleStartSession}
          >
            {isActive ? 'Stop Practice' : 'Begin Session'}
          </button>
        </div>

        {/* SUMMARY POPUP: Shows up at the very end after finishing an exercise */}
        {showSummary && (
          <div className="summary-overlay">
            <div className="summary-content">
              <h2>Session Complete</h2>
              <p>You completed {cyclesCompleted} cycles of {selectedExercise.name}.</p>
              <p>This data has been synced to your FitStack cloud.</p>
              <button onClick={() => { setShowSummary(false); setCyclesCompleted(0); }}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BreatheExercise;
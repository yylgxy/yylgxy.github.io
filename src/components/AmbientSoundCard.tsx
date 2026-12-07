import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Headphones, Pause, Play } from 'lucide-react';
import { LiquidCard } from './LiquidCard';

/**
 * Dynamic Island-inspired WebAudio rain synthesizer & focus atmosphere widget.
 * Keeps a subtle homage to the user's original "listening to rain" concept inside a modern Apple widget.
 */
export function AmbientSoundCard() {
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);
  const audioRef = useRef<{
    ctx: AudioContext;
    gain: GainNode;
    source: AudioBufferSourceNode;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.source.stop();
          audioRef.current.ctx.close();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const initAudio = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      setSupported(false);
      return null;
    }

    const ctx = new AudioCtx();
    const buffer = ctx.createBuffer(2, ctx.sampleRate * 4, ctx.sampleRate);
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const data = buffer.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.018 * white) / 1.018;
        data[i] = last * 3.0 + white * 0.045;
      }
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const highPass = ctx.createBiquadFilter();
    highPass.type = 'highpass';
    highPass.frequency.value = 320;

    const lowPass = ctx.createBiquadFilter();
    lowPass.type = 'lowpass';
    lowPass.frequency.value = 4600;

    const gain = ctx.createGain();
    gain.gain.value = 0;

    source.connect(highPass);
    highPass.connect(lowPass);
    lowPass.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    audioRef.current = { ctx, gain, source };
    return audioRef.current;
  };

  const toggleSound = async () => {
    const engine = audioRef.current ?? initAudio();
    if (!engine) return;

    if (engine.ctx.state === 'suspended') {
      await engine.ctx.resume();
    }

    const next = !playing;
    const now = engine.ctx.currentTime;
    engine.gain.gain.cancelScheduledValues(now);
    engine.gain.gain.setValueAtTime(engine.gain.gain.value, now);
    engine.gain.gain.linearRampToValueAtTime(next ? 0.22 : 0, now + 0.55);
    setPlaying(next);
  };

  return (
    <LiquidCard delay={0.28} className="h-full p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Headphones className="h-3.5 w-3.5 text-sky-600" />
          <span>专注声景</span>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
            playing
              ? 'bg-sky-500/12 text-sky-700 ring-1 ring-sky-500/20'
              : 'bg-slate-900/5 text-slate-500'
          }`}
        >
          {playing ? 'LIVE · ON' : 'STANDBY'}
        </span>
      </div>

      <div className="my-4 flex items-center gap-3.5">
        <button
          type="button"
          onClick={toggleSound}
          disabled={!supported}
          aria-pressed={playing}
          aria-label={playing ? '暂停雨声白噪音' : '播放雨声白噪音'}
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all active:scale-95 cursor-pointer ${
            playing
              ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/25'
              : 'bg-slate-900 text-white shadow-sm hover:bg-slate-800'
          }`}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
            <CloudRain className="h-4 w-4 text-sky-500 shrink-0" />
            <span className="truncate">细雨自习室</span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 truncate">
            {supported ? 'WebAudio 实时合成白噪音' : '当前浏览器不支持音频'}
          </p>
        </div>
      </div>

      {/* Equalizer bar visualizer */}
      <div className="flex h-7 items-end gap-1 rounded-xl bg-slate-900/[0.035] px-3 py-1.5">
        {[0.45, 0.85, 0.6, 1, 0.5, 0.9, 0.65, 0.8, 0.4, 0.75, 0.55, 0.85].map(
          (peak, idx) => (
            <motion.span
              key={idx}
              className={`flex-1 rounded-full ${
                playing ? 'bg-gradient-to-t from-sky-500 to-indigo-400' : 'bg-slate-300/80'
              }`}
              animate={
                playing
                  ? {
                      height: ['24%', `${Math.round(peak * 100)}%`, '30%'],
                    }
                  : { height: '24%' }
              }
              transition={
                playing
                  ? {
                      duration: 0.75 + (idx % 4) * 0.16,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: idx * 0.05,
                    }
                  : { duration: 0.3 }
              }
            />
          )
        )}
      </div>
    </LiquidCard>
  );
}

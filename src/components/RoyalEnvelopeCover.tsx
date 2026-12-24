import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { GaneshaCrest, RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalEnvelopeCoverProps {
  data: WeddingData;
  onOpen: () => void;
}

export function RoyalEnvelopeCover({ data, onOpen }: RoyalEnvelopeCoverProps) {
  return (
    <div className="relative min-h-screen w-full bg-[#3A0610] text-[#FBF4E4] flex items-center justify-center px-4 py-10 overflow-hidden">
      {/* Subtle radial velvet glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,16,38,0.65)_0%,rgba(42,4,11,0.98)_75%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-md w-full rounded-2xl border-2 border-[#D4AF62]/60 bg-[#4A0815]/90 p-7 sm:p-10 text-center shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
      >
        {/* Inner gold frame */}
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D4AF62]/30" />

        <div className="flex justify-center mb-3">
          <GaneshaCrest className="w-16 h-16" />
        </div>

        <p className="text-xs tracking-[0.25em] text-[#F3D58D] uppercase mb-1">
          {data.themes.rajasthani.invocation}
        </p>
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#FBF4E4]/75 mb-5">
          Royal Wedding Invitation
        </p>

        <h1 className="font-script text-5xl sm:text-6xl text-royal-gold leading-tight">
          {data.groom.firstName}
        </h1>
        <p className="font-serif-royal italic text-lg text-[#F3D58D] my-0.5">weds</p>
        <h2 className="font-script text-5xl sm:text-6xl text-royal-gold leading-tight">
          {data.bride.firstName}
        </h2>

        <div className="flex justify-center my-5">
          <RoyalMandalaDivider className="w-44 h-7" />
        </div>

        <p className="font-display text-xs sm:text-sm tracking-[0.2em] text-[#FBF4E4]/90">
          {data.weddingDate.displayDate}
        </p>
        <p className="text-xs text-[#F3D58D]/85 mt-1 mb-7">
          {data.venue.name} · Bengaluru
        </p>

        <button
          onClick={onOpen}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF62] via-[#F3D58D] to-[#D4AF62] px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#3A0610] shadow-[0_0_28px_rgba(212,175,98,0.4)] hover:scale-105 active:scale-95 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          Open Invitation
        </button>
      </motion.div>
    </div>
  );
}

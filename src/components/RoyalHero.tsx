import { motion } from 'framer-motion';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { GaneshaCrest, RoyalFloralBorder, RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalHeroProps {
  data: WeddingData;
}

export function RoyalHero({ data }: RoyalHeroProps) {
  return (
    <section className="relative bg-[#3A0610] text-[#FBF4E4] pt-4 pb-16 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(140,22,45,0.55),transparent_70%)] pointer-events-none" />

      <RoyalFloralBorder />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-3xl mx-auto mt-6 rounded-3xl border border-[#D4AF62]/50 bg-[#4A0815]/75 px-6 py-10 sm:px-12 sm:py-14 text-center shadow-2xl"
      >
        <div className="flex justify-center mb-3">
          <GaneshaCrest className="w-14 h-14" />
        </div>

        <p className="text-xs sm:text-sm tracking-[0.22em] text-[#F3D58D] mb-2">
          {data.themes.rajasthani.invocation}
        </p>
        <p className="text-xs uppercase tracking-[0.24em] text-[#FBF4E4]/80 mb-6">
          Suryavanshi &amp; Sharma Families Cordially Invite You
        </p>

        <h1 className="font-script text-6xl sm:text-7xl md:text-8xl text-royal-gold leading-none">
          {data.groom.firstName}
        </h1>
        <p className="font-serif-royal italic text-xl sm:text-2xl text-[#F3D58D] my-2">
          weds
        </p>
        <h2 className="font-script text-6xl sm:text-7xl md:text-8xl text-royal-gold leading-none">
          {data.bride.firstName}
        </h2>

        <div className="flex justify-center my-6">
          <RoyalMandalaDivider className="w-56 h-8" />
        </div>

        <p className="font-serif-royal text-base sm:text-lg text-[#FBF4E4]/90 max-w-xl mx-auto mb-6">
          {data.muhurtham.auspiciousNote}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/45 bg-[#3A0610]/85 px-4 py-2">
            <Calendar className="w-4 h-4 text-[#D4AF62]" />
            {data.weddingDate.displayDate} · {data.muhurtham.timeWindow}
          </span>
          <a
            href={data.venue.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/60 bg-[#3A0610]/85 px-4 py-2 text-[#F3D58D] hover:bg-[#D4AF62] hover:text-[#3A0610] transition"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{data.venue.name}, Bengaluru</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { CeremonyEvent, WeddingData } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalCountdownAndCeremoniesProps {
  data: WeddingData;
}

const CEREMONY_BACKGROUNDS: Record<CeremonyEvent['iconType'], string> = {
  haldi: 'https://live.staticflickr.com/2024/1802242483_410d5d18a3_b.jpg',
  mehendi: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=1200&q=85',
  sangeet: 'https://live.staticflickr.com/2459/4014203159_12251ed86a_b.jpg',
  muhurtham: 'https://live.staticflickr.com/3819/10543099966_2565655cf7_b.jpg',
  reception: 'https://live.staticflickr.com/3049/2976294184_c08bec291a_b.jpg',
};

export function RoyalCountdownAndCeremonies({ data }: RoyalCountdownAndCeremoniesProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(data.weddingDate.isoDateTime).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [data.weddingDate.isoDateTime]);

  const boxes = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <>
      {/* Countdown Band */}
      <section className="bg-[#3A0610] text-[#FBF4E4] py-14 px-4 border-y border-[#D4AF62]/35">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#F3D58D]">
            Countdown to the Sacred Subh Muhurtham
          </p>
          <p className="font-serif-royal italic text-base sm:text-lg text-[#FBF4E4]/85 mt-1">
            {data.weddingDate.hinduCalendarDate}
          </p>

          <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto mt-7">
            {boxes.map((b) => (
              <div
                key={b.label}
                className="rounded-2xl border border-[#D4AF62]/50 bg-[#4A0815]/90 py-4 px-2 shadow-lg"
              >
                <div className="font-display text-2xl sm:text-4xl text-royal-gold">
                  {String(b.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#FBF4E4]/75 mt-1">
                  {b.label}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#F3D58D]/90 mt-6">
            {data.muhurtham.lagna} · {data.muhurtham.nakshatra}
          </p>
        </div>
      </section>

      {/* Ceremonies Schedule with Atmospheric Background Images & Google Maps Navigation */}
      <section className="relative bg-[#2B040C] text-[#FBF4E4] py-16 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://live.staticflickr.com/4857/30903116097_9040e62cc6_b.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3A0610]/90 via-[#2B040C]/85 to-[#3A0610]/95" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#F3D58D] font-semibold">
              Wedding Events
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-royal-gold mt-2">
              Auspicious Ceremonies
            </h2>
            <div className="flex justify-center mt-3">
              <RoyalMandalaDivider className="w-48 h-7" />
            </div>
          </div>

          <div className="space-y-6">
            {data.ceremonies.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="relative overflow-hidden rounded-2xl border border-[#D4AF62]/55 shadow-2xl"
              >
                {/* Ceremony Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{ backgroundImage: `url(${CEREMONY_BACKGROUNDS[ev.iconType]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2A040B]/92 via-[#3A0610]/86 to-[#2A040B]/80" />

                <div className="relative z-10 p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-display text-lg sm:text-xl text-[#F3D58D]">
                        {ev.name}
                      </h3>
                      <p className="text-xs text-[#FBF4E4]/80 mt-0.5">{ev.hindiTitle}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#D4AF62]/60 bg-[#2A040B]/85 text-[#F3D58D] px-3.5 py-1 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {ev.time}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#F3D58D]/90 mb-3">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF62]" />
                      {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF62]" />
                      {ev.venueArea}
                    </span>
                  </div>

                  <p className="font-serif-royal text-base text-[#FBF4E4]/92 leading-relaxed">
                    {ev.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D4AF62]/25">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#F3D58D] font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF62]" />
                      Attire: {ev.dressCode}
                    </p>

                    <a
                      href={data.venue.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF62] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2A040B] hover:bg-[#F3D58D] transition"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      Navigate
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

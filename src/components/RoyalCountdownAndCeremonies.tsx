import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { CeremonyEvent, WeddingData } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalCountdownAndCeremoniesProps {
  data: WeddingData;
}

const CEREMONY_IMAGES: Record<CeremonyEvent['iconType'], string> = {
  haldi: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1000&q=85',
  mehendi: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&w=1000&q=85',
  sangeet: 'https://live.staticflickr.com/2459/4014203159_12251ed86a_b.jpg',
  muhurtham: 'https://images.unsplash.com/photo-1545232972-907690f5f72e?auto=format&fit=crop&w=1000&q=85',
  reception: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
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

      {/* Ceremonies Schedule — Clean 2-Card-Per-Row Layout with Separate Top Image Banner */}
      <section className="bg-[#32050E] text-[#FBF4E4] py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.ceremonies.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className={`flex flex-col overflow-hidden rounded-2xl border border-[#D4AF62]/55 bg-[#FFFDF8] text-[#3B0812] shadow-xl ${
                  idx === data.ceremonies.length - 1 ? 'md:col-span-2 md:max-w-xl md:mx-auto w-full' : ''
                }`}
              >
                {/* Clean Unobstructed Image Header */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                  <img
                    src={CEREMONY_IMAGES[ev.iconType]}
                    alt={ev.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A040B]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#3A0610]/90 border border-[#D4AF62]/60 text-[#F3D58D] px-3 py-1 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {ev.time}
                  </span>
                </div>

                {/* Clean Solid Ivory Content Body */}
                <div className="flex-1 flex flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl text-[#3B0812]">
                      {ev.name}
                    </h3>
                    <p className="text-xs text-[#8E1D31] mt-0.5">{ev.hindiTitle}</p>

                    <div className="mt-3 space-y-1 text-xs text-[#6E0D1D]">
                      <p className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B68932] shrink-0" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#B68932] shrink-0" />
                        <span>{ev.venueArea}</span>
                      </p>
                    </div>

                    <p className="font-serif-royal text-base text-[#4A1C24] leading-relaxed mt-3">
                      {ev.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#D4AF62]/30 flex flex-wrap items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#8E1D31] font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-[#B68932] shrink-0" />
                      <span>Attire: {ev.dressCode}</span>
                    </p>

                    <a
                      href={data.venue.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#3A0610] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3D58D] hover:bg-[#5C0B1B] transition"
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

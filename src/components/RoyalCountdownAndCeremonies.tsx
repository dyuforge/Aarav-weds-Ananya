import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalCountdownAndCeremoniesProps {
  data: WeddingData;
}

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

      {/* Ceremonies Schedule */}
      <section className="bg-[#FBF4E4] text-[#3B0812] py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#8E1D31] font-semibold">
              Wedding Events
            </p>
            <h2 className="font-display text-2xl sm:text-3xl text-[#3B0812] mt-2">
              Auspicious Ceremonies
            </h2>
            <div className="flex justify-center mt-3">
              <RoyalMandalaDivider className="w-48 h-7" />
            </div>
          </div>

          <div className="space-y-5">
            {data.ceremonies.map((ev, idx) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-2xl border border-[#D4AF62]/65 bg-[#FFFDF8] p-6 sm:p-7 shadow-[0_8px_28px_rgba(59,8,18,0.06)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl text-[#3B0812]">
                      {ev.name}
                    </h3>
                    <p className="text-xs text-[#8E1D31] mt-0.5">{ev.hindiTitle}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#3A0610] text-[#F3D58D] px-3.5 py-1 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {ev.time}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#6E0D1D] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B68932]" />
                    {ev.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B68932]" />
                    {ev.venueArea}
                  </span>
                </div>

                <p className="font-serif-royal text-base text-[#4A1C24] leading-relaxed">
                  {ev.description}
                </p>

                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#8E1D31] font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#B68932]" />
                  Attire: {ev.dressCode}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

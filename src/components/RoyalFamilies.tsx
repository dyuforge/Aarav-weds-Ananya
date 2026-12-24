import { motion } from 'framer-motion';
import { WeddingData } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalFamiliesProps {
  data: WeddingData;
}

export function RoyalFamilies({ data }: RoyalFamiliesProps) {
  const profiles = [
    { role: 'The Groom', person: data.groom },
    { role: 'The Bride', person: data.bride },
  ];

  return (
    <section className="bg-[#FBF4E4] text-[#3B0812] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.26em] text-[#8E1D31] font-semibold">
            Sacred Union of Two Families
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3B0812] mt-2">
            The Groom &amp; The Bride
          </h2>
          <div className="flex justify-center mt-3">
            <RoyalMandalaDivider className="w-48 h-7" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profiles.map(({ role, person }, idx) => (
            <motion.div
              key={role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-2xl border-2 border-[#D4AF62]/60 bg-[#FFFDF8] p-7 sm:p-8 text-center shadow-[0_12px_36px_rgba(59,8,18,0.08)]"
            >
              <span className="inline-block rounded-full bg-[#3A0610] text-[#F3D58D] px-4 py-1 text-[11px] uppercase tracking-[0.2em] mb-4">
                {role}
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-[#3B0812]">
                {person.fullName}
              </h3>
              <p className="font-serif-royal text-base text-[#6E0D1D] font-semibold mt-3">
                {person.parents.father} {person.parents.mother}
              </p>
              <p className="text-xs text-[#6E0D1D]/80 mt-1">
                {person.parents.familyOrigin}
              </p>
              <div className="w-16 h-px bg-[#D4AF62]/60 mx-auto my-4" />
              <p className="font-serif-royal italic text-base text-[#4A1C24]">
                {person.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

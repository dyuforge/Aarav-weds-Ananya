import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, X } from 'lucide-react';
import { GalleryPhoto, WeddingVideoConfig } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalGalleryAndFilmProps {
  photos: GalleryPhoto[];
  video: WeddingVideoConfig;
}

export function RoyalGalleryAndFilm({ photos, video }: RoyalGalleryAndFilmProps) {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  return (
    <section className="bg-[#3A0610] text-[#FBF4E4] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[#F3D58D]">
            Cherished Moments
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-royal-gold mt-2">
            Royal Wedding Gallery
          </h2>
          <div className="flex justify-center mt-3">
            <RoyalMandalaDivider className="w-48 h-7" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              type="button"
              key={photo.id}
              onClick={() => setSelected(photo)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="group text-left rounded-2xl border border-[#D4AF62]/45 bg-[#4A0815]/80 p-3 shadow-xl hover:border-[#F3D58D] transition"
            >
              <div className="aspect-[4/5] jharokha-arch overflow-hidden border border-[#D4AF62]/30">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-3 px-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#F3D58D]">
                  {photo.aspectLabel}
                </p>
                <h3 className="font-display text-base text-[#FBF4E4] mt-0.5">
                  {photo.title}
                </h3>
                <p className="text-xs text-[#FBF4E4]/75 mt-1 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Dedicated Wedding Film */}
        <div className="mt-14 rounded-3xl border border-[#D4AF62]/45 bg-[#4A0815]/75 p-5 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#F3D58D]">
                <Film className="w-4 h-4" />
                {video.subtitle}
              </p>
              <h3 className="font-display text-xl sm:text-2xl text-[#FBF4E4] mt-1">
                {video.title}
              </h3>
            </div>
            <span className="text-xs text-[#F3D58D]/85">{video.location}</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#D4AF62]/40 bg-black aspect-video">
            <video
              controls
              preload="metadata"
              poster={video.posterUrl}
              className="w-full h-full object-cover"
            >
              <source src={video.videoUrl} type="video/mp4" />
            </video>
          </div>
          <p className="font-serif-royal text-base text-[#FBF4E4]/85 mt-4 text-center max-w-2xl mx-auto">
            {video.description}
          </p>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-2xl border border-[#D4AF62]/60 bg-[#3A0610] p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 rounded-full bg-black/60 p-1.5 text-[#F3D58D]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.imageUrl}
                alt={selected.title}
                className="w-full max-h-[70vh] object-contain rounded-xl"
              />
              <h4 className="font-display text-lg text-[#F3D58D] mt-3">{selected.title}</h4>
              <p className="text-xs text-[#FBF4E4]/80 mt-1">{selected.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { ExternalLink, Heart, MapPin, RotateCcw } from 'lucide-react';
import { WeddingData } from '../data/weddingData';
import { RoyalMandalaDivider } from './RoyalOrnaments';

interface RoyalVenueFooterProps {
  data: WeddingData;
  onReplayCover: () => void;
}

export function RoyalVenueFooter({ data, onReplayCover }: RoyalVenueFooterProps) {
  return (
    <>
      <section className="bg-[#FBF4E4] text-[#3B0812] py-16 px-4">
        <div className="max-w-3xl mx-auto rounded-3xl border-2 border-[#D4AF62]/60 bg-[#FFFDF8] p-7 sm:p-10 text-center shadow-lg">
          <p className="text-xs uppercase tracking-[0.24em] text-[#8E1D31] font-semibold">
            Wedding Venue
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-[#3B0812] mt-2">
            {data.venue.name}
          </h2>
          <p className="font-serif-royal text-base sm:text-lg text-[#6E0D1D] mt-1">
            {data.venue.hallName}
          </p>
          <div className="flex justify-center my-4">
            <RoyalMandalaDivider className="w-44 h-6" />
          </div>
          <p className="text-sm text-[#4A1C24]">
            {data.venue.addressLine1}, {data.venue.addressLine2}
          </p>
          <p className="text-sm font-medium text-[#3B0812] mt-1">
            {data.venue.cityStatePin}
          </p>
          <p className="text-xs text-[#6E0D1D]/80 mt-2">{data.venue.landmark}</p>
          <p className="font-serif-royal italic text-sm sm:text-base text-[#4A1C24] mt-4 max-w-xl mx-auto">
            {data.venue.hospitalityNote}
          </p>

          <a
            href={data.venue.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3A0610] px-7 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#F3D58D] hover:bg-[#520A18] transition"
          >
            <MapPin className="w-4 h-4" />
            Google Maps Directions
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <footer className="bg-[#29040B] text-[#FBF4E4] py-12 px-4 text-center border-t border-[#D4AF62]/30">
        <p className="text-xs uppercase tracking-[0.25em] text-[#F3D58D]">
          With Best Compliments &amp; Warm Regards From
        </p>
        <p className="font-display text-lg sm:text-xl text-[#FBF4E4] mt-2">
          The Suryavanshi &amp; Sharma Families
        </p>
        <p className="text-xs text-[#F3D58D]/75 mt-2">
          {data.rsvp.contactPerson} · {data.rsvp.displayPhone}
        </p>

        <button
          type="button"
          onClick={onReplayCover}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF62]/45 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#F3D58D] hover:bg-[#4A0815] transition"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Replay Opening Card
        </button>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#FBF4E4]/65">
          <span className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="w-3 h-3 text-[#D4AF62] fill-[#D4AF62]" />
          </span>
          <a
            href="https://github.com/dyuforge"
            target="_blank"
            rel="noreferrer"
            className="text-[#F3D58D] hover:underline font-semibold"
          >
            DYUFORGE
          </a>
          <span>·</span>
          <a href="tel:+918088387310" className="text-[#F3D58D] hover:underline">
            8088387310
          </a>
        </div>
      </footer>
    </>
  );
}

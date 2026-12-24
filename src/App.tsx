import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { defaultWeddingData } from './data/weddingData';
import { RoyalEnvelopeCover } from './components/RoyalEnvelopeCover';
import { RoyalHero } from './components/RoyalHero';
import { RoyalFamilies } from './components/RoyalFamilies';
import { RoyalCountdownAndCeremonies } from './components/RoyalCountdownAndCeremonies';
import { RoyalGalleryAndFilm } from './components/RoyalGalleryAndFilm';
import { RoyalVenueFooter } from './components/RoyalVenueFooter';
import { AudioController } from './components/AudioController';

export function App() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF4E4] text-[#3B0812] overflow-x-hidden">
      <AudioController />
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div key="cover" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <RoyalEnvelopeCover data={defaultWeddingData} onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
          >
            <RoyalHero data={defaultWeddingData} />
            <RoyalFamilies data={defaultWeddingData} />
            <RoyalCountdownAndCeremonies data={defaultWeddingData} />
            <RoyalGalleryAndFilm
              photos={defaultWeddingData.gallery}
              video={defaultWeddingData.video}
            />
            <RoyalVenueFooter data={defaultWeddingData} onReplayCover={handleReplay} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

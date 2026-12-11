import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { IMAGES } from '../../constants/images';
import ParallaxHeroImages from '../ui/ParallaxHeroImages';

const heroImages = [
  IMAGES.galleryEvents[0].images[0].src,
  IMAGES.galleryEvents[2].images[2].src,
  ...IMAGES.galleryEvents[1].images.slice(0, 2).map(({ src }) => src)
];
const mobileHeroImages = IMAGES.galleryEvents[0].images
  .slice(0, 2)
  .map(({ src }) => src);

export default function Hero({ onExploreClick }) {
  return (
    <ParallaxHeroImages
      images={heroImages}
      mobileImages={mobileHeroImages}
      backgroundImage={IMAGES.home.hero}
    >
      <div className="relative z-10 mx-4 flex max-w-3xl flex-col items-center gap-5 bg-transparent px-6 py-8 text-center sm:mx-6 sm:px-12 sm:py-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex rounded-full border border-hero-gold/35 bg-hero-gold/10 px-4 py-2 font-sans text-xs font-semibold tracking-[0.16em] text-hero-gold uppercase"
        >
          A Music-Based Mental Wellness Initiative
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="max-w-3xl font-script text-4xl leading-tight text-hero-ivory drop-shadow-lg sm:text-5xl md:text-6xl"
        >
          Resonance for the Mind.<br />Music for the Soul.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="max-w-2xl font-sans text-base leading-relaxed text-hero-ivory drop-shadow-md sm:text-lg"
        >
          Pranava bridges the scientific credibility of psychological research with the profound healing power of music. Discover a quiet space designed to soothe anxiety, stress, loneliness, and emotional trauma.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="mt-1 flex w-full flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            onClick={onExploreClick}
            className="min-h-12 w-full rounded-full border-2 border-hero-gold bg-hero-gold px-7 py-3.5 text-xs font-semibold tracking-widest text-hero-ink transition-colors hover:border-hero-ivory hover:bg-hero-ivory sm:w-auto"
          >
            Explore Our Approach
          </Button>
          <Button
            to="/about"
            variant="secondary"
            className="min-h-12 w-full rounded-full border-2 border-hero-ivory/65 bg-transparent px-7 py-3.5 text-xs font-semibold tracking-widest text-hero-ivory transition-colors hover:bg-hero-ivory hover:text-hero-ink sm:w-auto"
          >
            Our Story
          </Button>
        </motion.div>
      </div>
    </ParallaxHeroImages>
  );
}

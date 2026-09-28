import { motion } from 'framer-motion';
import Container from '../ui/Container';
import { IMAGES } from '../../constants/images';

export default function RecognizedBy() {
  return (
    <section className="py-16 sm:py-20 bg-primary-accent/10 border-y border-divider w-full">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-16"
        >
          <div className="max-w-md text-center lg:text-left lg:pt-1">
            <span className="font-sans text-xs tracking-widest uppercase text-secondary-accent font-semibold">
              In Good Company
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-primary-text font-normal leading-tight tracking-tight mt-3">
              Recognized By
            </h2>
            <p className="font-sans text-sm text-secondary-text leading-relaxed mt-4">
              Our work is connected to respected academic and cultural institutions that support the study and practice of music, wellness, and Indian knowledge traditions.
            </p>
          </div>

          <div className="w-full lg:max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {IMAGES.navLogos.map(logo => (
              <div
                key={logo.alt}
                className="h-56 sm:h-64 flex items-center justify-center overflow-hidden"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import SEO from '../../components/common/SEO';
import Container from '../../components/ui/Container';
import PageBanner from '../../components/ui/PageBanner';
import { IMAGES } from '../../constants/images';

const galleryEvents = IMAGES.galleryEvents;

export default function Gallery() {
  const [selectedEventId, setSelectedEventId] = useState(galleryEvents[0]?.id);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const selectedEvent = galleryEvents.find(event => event.id === selectedEventId) || galleryEvents[0];

  if (!selectedEvent) return null;

  const slides = selectedEvent.images.map(image => ({
    src: image.src,
    alt: image.alt
  }));

  return (
    <>
      <SEO
        title="Gallery"
        description="The Pranava-Music Therapy Lab gallery will feature moments from our workshops, research sessions, and healing spaces at IIT Kharagpur."
        canonicalPath="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' }
        ]}
      />

      <PageBanner
        image={selectedEvent.cover}
        alt={selectedEvent.coverAlt}
        title="Our Gallery"
        subtitle="Gallery"
      />

      <section className="py-20 sm:py-28 bg-surface w-full">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl mx-auto text-center mb-14 space-y-4"
          >
            <span className="font-sans text-xs tracking-widest uppercase text-secondary-accent font-semibold">
              Moments of Resonance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary-text font-normal tracking-tight leading-snug">
              Explore Our Events
            </h2>
            <p className="font-sans text-sm text-secondary-text leading-relaxed">
              Browse memories from Pranava's workshops, research sessions, and healing spaces.
            </p>
            <div className="w-12 h-[2px] bg-secondary-accent mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 items-start">
            <aside aria-label="Gallery events" className="lg:sticky lg:top-28">
              <p className="font-sans text-xs tracking-widest uppercase text-secondary-text mb-4">
                Events
              </p>
              <div className="space-y-4">
                {galleryEvents.map(event => {
                  const isSelected = event.id === selectedEvent.id;

                  return (
                    <button
                      key={event.id}
                      type="button"
                      onClick={() => setSelectedEventId(event.id)}
                      aria-pressed={isSelected}
                      className={`group w-full text-left border transition-all duration-300 ${isSelected ? 'border-primary-accent shadow-md' : 'border-border hover:border-primary-accent/60'}`}
                    >
                      <div className="aspect-[1.55] overflow-hidden bg-bg">
                        <img
                          src={event.cover}
                          alt={event.coverAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 bg-surface">
                        <p className="font-serif text-lg text-primary-text leading-snug">{event.name}</p>
                        <p className="font-sans text-xs text-secondary-text mt-1">{event.date}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="font-sans text-xs tracking-widest uppercase text-secondary-accent mb-2">Selected event</p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-primary-text">{selectedEvent.name}</h3>
                </div>
                <span className="font-sans text-xs text-secondary-text whitespace-nowrap">{selectedEvent.images.length} moments</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {selectedEvent.images.map((image, index) => (
                  <motion.button
                    key={image.src}
                    type="button"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View gallery image ${index + 1}`}
                    className={`group relative overflow-hidden bg-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent ${index === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-[4/3]'}`}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-primary-text/0 group-hover:bg-primary-text/15 transition-colors duration-300" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Lightbox
        index={lightboxIndex}
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        slides={slides}
      />
    </>
  );
}

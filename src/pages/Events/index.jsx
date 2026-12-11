import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../../components/common/SEO';
import PageBanner from '../../components/ui/PageBanner';
import Container from '../../components/ui/Container';
import Button from '../../components/ui/Button';
import CTA from '../../components/sections/CTA';
import { IMAGES } from '../../constants/images';
import pranavaPoster from '../../assets/images/Pranava-poster.jpeg';
import posterTwo from '../../assets/images/poster-2.jpeg';
import posterThree from '../../assets/images/poster-3.jpeg';
import posterFour from '../../assets/images/poster-4.png';

/**
 * Events page — shows the official Pranava poster and a Register button,
 * with filter tabs to browse by category.
 */
export default function Events() {
  const [activeFilter, setActiveFilter] = useState('all');

  const events = [
    {
      id: 'pranava-music-therapy-lab',
      poster: pranavaPoster,
      alt: 'Pranava – The Music Therapy Lab event poster',
      category: 'sound-workshops'
    },
    {
      id: 'pranava-music-therapy-lab-2',
      poster: posterTwo,
      alt: 'Pranava Music Therapy Lab event poster',
      category: 'sound-workshops'
    },
    {
      id: 'pranava-music-therapy-lab-3',
      poster: posterThree,
      alt: 'Pranava Music Therapy Lab event poster',
      category: 'sound-workshops'
    },
    {
      id: 'sing-smile-unwind',
      poster: posterFour,
      alt: 'Sing, Smile & Unwind: Discover the Joy of Music, hosted by Supantha Bose on 19 November 2026 at IIT Kharagpur',
      category: 'sound-workshops'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Events' },
    { key: 'sound-workshops', label: 'Workshops' },
    { key: 'academic-seminars', label: 'Seminars' }
  ];

  const visibleEvents = activeFilter === 'all'
    ? events
    : events.filter(event => event.category === activeFilter);

  const handleRegister = () => {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLSeJITfcEf8Gk74bYyRdVw7oK1lkUKq46ykiyjwTVCh7jBYlbQ/viewform?usp=publish-editor', '_blank');
  };

  return (
    <>
      <SEO
        title="Events & Workshops"
        description="Join us for restorative Sound Workshops and academic psychoacoustic Seminars at IIT Kharagpur. Register interest for upcoming events today."
        canonicalPath="/events"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Events', path: '/events' }
        ]}
      />

      <PageBanner
        image={IMAGES.gallery[2].src}
        alt="Events and workshops header banner"
        title="Events &amp; Workshops"
        subtitle="Events"
      />

      <section className="py-20 bg-surface w-full">
        <Container>
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-14 border-b border-divider pb-6">
            {filters.map(filter => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-5 py-2 font-sans text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 relative ${activeFilter === filter.key
                  ? 'text-primary-accent font-semibold'
                  : 'text-secondary-text hover:text-primary-text'
                  }`}
              >
                {filter.label}
                {activeFilter === filter.key && (
                  <motion.div
                    layoutId="activeFilterBorder"
                    className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-primary-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 max-w-3xl mx-auto">
            {visibleEvents.map(event => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="relative bg-bg border border-primary-accent/15 hover:border-primary-accent/35 rounded-2xl p-6 sm:p-10 shadow-sm hover:shadow-lg transition-all duration-500 group flex flex-col items-center gap-10"
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-accent via-secondary-accent to-primary-accent rounded-t-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="w-full rounded-xl overflow-hidden shadow-md">
                  <img
                    src={event.poster}
                    alt={event.alt}
                    className="w-full h-auto object-contain"
                    loading="lazy"
                  />
                </div>

                <Button
                  onClick={handleRegister}
                  className="px-12 py-3 text-sm tracking-widest"
                >
                  Register for the Event
                </Button>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}

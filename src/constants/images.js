// Centralized image constants to support easy swaps, lazy loading, and future CDN/WebP configurations.
import logoImage from '../assets/images/logo-p.png';
import heroHome from '../assets/images/hero-home.png';
import heroAbout from '../assets/images/about-hero.png';
import aboutHomeImage from '../assets/images/about-us-home.jpeg';
import whatWeDoImage from '../assets/images/what-we-do-new.jpeg';
import krishnaFluteImage from '../assets/images/krishna-flute.jpg';
import objectivesImage from '../assets/images/objectives-new.jpeg';
import gallery1 from '../assets/images/gallery-new.png';
import gallery2 from '../assets/images/gallery-2.jpeg';
import gallery3 from '../assets/images/gallery-3.jpg';
import traumaImage from '../assets/images/trauma-integration.jpeg';
import lonelinessImage from '../assets/images/loneliness.jpeg';
import anxietyImage from '../assets/images/anxiety-reduction.jpeg';
import stressImage from '../assets/images/stress-alleviation.jpeg';
import methodologyImage from '../assets/images/methodology.jpeg';
import focusHeroImage from '../assets/images/focus-hero.jpeg';
import gapNeuroscienceImage from '../assets/images/Gap-Nuroscience.jpeg';
import contactHeroImage from '../assets/images/bg-contact-us.jpeg';
import logoIITKgp75 from '../assets/images/logo-iit-kgp-75.jpg';
import logoCulturalSymbols from '../assets/images/logo-cultural-symbols.jpg';
import logoIITKgp from '../assets/images/iit-kgp.png';
import galleryEvent1 from '../assets/gallery/img-1.jpeg';
import galleryEvent2 from '../assets/gallery/img-2.jpeg';
import galleryEvent3 from '../assets/gallery/img-3.jpeg';
import galleryEvent4 from '../assets/gallery/img-4.jpeg';
import galleryEvent5 from '../assets/gallery/img-5.jpeg';
import galleryEvent6 from '../assets/gallery/img-6.jpeg';
import galleryEvent7 from '../assets/gallery/img-7.jpeg';
import galleryEvent8 from '../assets/gallery/img-8.jpeg';
import galleryEvent2Image1 from '../assets/gallery/s-ii-007.jpeg' ;
import galleryEvent2Image2 from '../assets/gallery/s-ii-002.jpeg';
import galleryEvent2Image3 from '../assets/gallery/s-ii-003.jpeg';
import galleryEvent2Image4 from '../assets/gallery/s-ii-004.jpeg';
import galleryEvent2Image5 from '../assets/gallery/s-ii-005.jpeg';
import galleryEvent2Image6 from '../assets/gallery/s-ii-006.jpeg';
import galleryEvent2Image7 from '../assets/gallery/s-ii-001.jpeg';
import galleryEvent2Image8 from '../assets/gallery/s-ii-008.jpeg';
import galleryEvent3Image1 from '../assets/gallery/img-001-s3.jpeg';
import galleryEvent3Image2 from '../assets/gallery/img-002-s3.jpeg';
import galleryEvent3Image3 from '../assets/gallery/img-003-s3.jpeg';
import galleryEvent3Image4 from '../assets/gallery/img-004-s3.jpeg';
import galleryEvent3Image5 from '../assets/gallery/img-005-s3.jpeg';
import galleryEvent3Image6 from '../assets/gallery/img-006-s3.jpeg';
import galleryEvent3Image7 from '../assets/gallery/img-007-s3.jpeg';
import galleryEvent3Image8 from '../assets/gallery/img-008-s3.jpeg';
import galleryEvent3Image9 from '../assets/gallery/img-009-s3.jpeg';


export const IMAGES = {
  logo: {
    src: logoImage,
    alt: 'Pranava Music Therapy Lab logo'
  },
  navLogos: [
    {
      src: logoIITKgp75,
      alt: 'IIT Kharagpur – 75 Years, Dedicated to the Service of the Nation'
    },
    {
      src: logoCulturalSymbols,
      alt: 'Indian Cultural Symbols – Unity in Diversity'
    },
    {
      src: logoIITKgp,
      alt: 'Indian Institute of Technology Kharagpur emblem'
    }
  ],
  galleryEvents: [
    {
      id: 'music-therapy-session',
      name: 'Music Therapy Session',
      date: 'Pranava Music Therapy Lab',
      cover: galleryEvent1,
      coverAlt: 'Participants gathered for a music therapy session at IIT Kharagpur.',
      images: [
        { src: galleryEvent1, alt: 'Participants gathered for a music therapy session at IIT Kharagpur.' },
        { src: galleryEvent2, alt: 'A musician performing during the Pranava music therapy session.' },
        { src: galleryEvent3, alt: 'A wide view of the audience attending the music therapy session.' },
        { src: galleryEvent4, alt: 'Participants listening to a live music therapy performance.' },
        { src: galleryEvent5, alt: 'A detail from the Pranava session space.' },
        { src: galleryEvent6, alt: 'The audience gathered inside the academy performance space.' },
        { src: galleryEvent7, alt: 'A moment from the live music therapy programme.' },
        { src: galleryEvent8, alt: 'Participants sharing the music therapy experience.' }
      ]
    },
    {
      id: 'music-therapy-session-ii',
      name: 'Music Therapy Lab',
      date: 'Pranava Music Therapy Lab',
      cover: galleryEvent2Image1,
      coverAlt: 'Participants gathered for the second Pranava music therapy session.',
      images: [
        { src: galleryEvent2Image1, alt: 'Participants gathered for the second Pranava music therapy session.' },
        { src: galleryEvent2Image2, alt: 'A moment from the second Pranava music therapy session.' },
        { src: galleryEvent2Image3, alt: 'Participants taking part in the second music therapy session.' },
        { src: galleryEvent2Image4, alt: 'A view of the second Pranava music therapy session.' },
        { src: galleryEvent2Image5, alt: 'Participants attending the second music therapy session.' },
        { src: galleryEvent2Image6, alt: 'A moment from the second music therapy session at Pranava.' },
        { src: galleryEvent2Image7, alt: 'The audience during the second Pranava music therapy session.' },
        { src: galleryEvent2Image8, alt: 'Participants sharing the second music therapy experience.' }
      ]
    },
    {
      id: 'music-therapy-session-iii',
      name: 'Music Therapy Lab',
      date: 'Pranava Music Therapy Lab',
      cover: galleryEvent3Image3,
      coverAlt: 'Participants attending the music therapy lab session.',
      images: [
        { src: galleryEvent3Image1, alt: 'Participants gathered for a music therapy lab session.' },
        { src: galleryEvent3Image2, alt: 'A speaker presenting during the music therapy lab session.' },
        { src: galleryEvent3Image3, alt: 'Participants attending the music therapy lab session.' },
        { src: galleryEvent3Image4, alt: 'A view of the music therapy lab session space.' },
        { src: galleryEvent3Image5, alt: 'Participants taking part in the music therapy lab session.' },
        { src: galleryEvent3Image6, alt: 'A moment from the music therapy lab session.' },
        { src: galleryEvent3Image7, alt: 'The audience gathered during the music therapy lab session.' },
        { src: galleryEvent3Image8, alt: 'Participants sharing the music therapy lab experience.' },
        { src: galleryEvent3Image9, alt: 'A wide view of the music therapy lab session.' }
      ]
    }
  ],
  home: {
    hero: heroHome,
    heroAlt: 'A collage of Pranava music therapy sessions, participants, and performances.',
    aboutSection: aboutHomeImage,
    aboutSectionAlt: "Classical Indian music theme showing a performer with tanpura amidst flower petals and warm ambient light.",
    whatWeDoImage: whatWeDoImage,
    krishnaFlute: krishnaFluteImage,
    objectivesImage: objectivesImage
  },
  about: {
    hero: heroAbout,
    heroAlt: "Soft light filtering through a room, creating a calm atmosphere of healing and research.",
    mainImage: aboutHomeImage,
    methodology: methodologyImage,
    beginnings: gapNeuroscienceImage,
    beginningsAlt: "Artistic illustration bridging auditory neuroscience with cultural wellness traditions."
  },
  contact: {
    hero: contactHeroImage,
    heroAlt: "Warm artistic portrait backdrop for connecting with Pranava Music Therapy Lab."
  },
  focusAreas: {
    hero: focusHeroImage,
    trauma: traumaImage,
    loneliness: lonelinessImage,
    anxiety: anxietyImage,
    stress: stressImage,
  },
  gallery: [
    {
      src: gallery1,
      alt: "A vibrant moment from a Pranava-Music Therapy Lab session at IIT Kharagpur capturing participants engaged in a therapeutic music circle.",
      caption: "Lab Sessions at IIT Kharagpur"
    },
    {
      src: gallery2,
      alt: "An artistic representation of soundwaves reflecting on clean sand, showing therapeutic rhythm.",
      caption: "Visualizing Rhythm"
    },
    {
      src: gallery3,
      alt: "Soft evening light casting long shadows on piano keys, showing peace and classical beauty.",
      caption: "Evening Reflection"
    }
  ],
  placeholder: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%23F8F8F6'/></svg>"
};

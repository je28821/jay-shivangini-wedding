import { WeddingConfig } from '../types/wedding';

/**
 * =======================================================================
 * CENTRALIZED WEDDING INVITATION CONFIGURATION
 * Jay & Shivangini — 29 January 2027
 * =======================================================================
 */

export const weddingConfig: WeddingConfig = {
  couple: {
    groom: {
      name: 'Jay',
      fullName: 'Jay Mistry',
      avatar: '/images/avatars/groom-avatar.jpg',
      portrait: '/images/jay-portrait.jpg',
      role: 'Groom',
    },
    bride: {
      name: 'Shivangini',
      fullName: 'Shivangini Lad',
      avatar: '/images/avatars/bride-avatar.jpg',
      portrait: '/images/shivangini-portrait.jpg',
      role: 'Bride',
    },
    combinedName: 'JAY & SHIVANGINI',
    weddingDate: '29 January 2027',
    weddingDateFull: 'FRIDAY, 29 JANUARY 2027',
    weddingCity: 'KADODARA, GUJARAT',
    tagline: 'Together Forever',
    subTagline: 'A Celebration of Love',
    quote:
      'Together with our families, we joyfully invite you to grace our sacred union with your love, blessings, and presence.',
    dancingCoupleAvatar: '/images/avatars/couple-dancing.jpg',
    mainCouplePhoto: '/images/couple-main.jpg',
  },

  events: [
    {
      id: 'ganesh-pujan',
      title: 'Ganesh Pujan / Mandap Muhurat',
      subtitle: 'Shubh Aarambh & Divine Blessings',
      date: 'Wednesday, 27 January 2027',
      time: '2:00 PM',
      location: 'Our Residence',
      hosts: [
        'Pranav R. Mistry',
        'Nikhunj R. Mistry',
        'Rashmi P. Mistry',
        'Sweety N. Mistry',
      ],
      iconType: 'ganesha',
      dayTag: 'Day 1 • Auspicious Beginning',
      accentGradient: 'from-amber-50/90 via-[#FFFDF9] to-maroon-50/40',
      badgeStyle: 'bg-maroon-50 text-maroon-700 border-maroon-200/80',
    },
    {
      id: 'geet-sandhya',
      title: 'Geet Sandhya',
      subtitle: 'Melodies, Folk Songs & Warmth',
      date: 'Wednesday, 27 January 2027',
      time: '8:00 PM',
      location: 'Our Residence',
      hosts: ['Vidhi S. Mistry (NZ)', 'Kavya S. Mistry (NZ)'],
      iconType: 'geet',
      dayTag: 'Day 1 • Musical Evening',
      accentGradient: 'from-gold-50/90 via-[#FFFDF9] to-rose-50/50',
      badgeStyle: 'bg-gold-100/80 text-gold-800 border-gold-300/70',
    },
    {
      id: 'grah-shanti',
      title: 'Grah Shanti',
      subtitle: 'Sacred Vedic Prayers & Harmony',
      date: 'Thursday, 28 January 2027',
      time: '2:00 PM',
      location: 'Our Residence',
      hosts: ['Dev A. Mistry'],
      iconType: 'kalash',
      dayTag: 'Day 2 • Sacred Ritual',
      accentGradient: 'from-orange-50/80 via-[#FFFDF9] to-gold-50/60',
      badgeStyle: 'bg-amber-50 text-amber-900 border-amber-200/80',
    },
    {
      id: 'priti-bhojan',
      title: 'Priti Bhojan',
      subtitle: 'Joyful Feast & Warm Hospitality',
      date: 'Thursday, 28 January 2027',
      time: '5:00 PM',
      location: 'Anavil Samaj Ni Vadi (Maganwadi)',
      address: 'Kadodara–Bardoli Road.',
      hosts: [
        'Vishal B. Mistry',
        'Jenish D. Mistry',
        'Dhruv K. Mistry (USA)',
      ],
      iconType: 'thali',
      dayTag: 'Day 2 • Grand Feast',
      accentGradient: 'from-maroon-50/60 via-[#FFFDF9] to-champagne-light/70',
      badgeStyle: 'bg-maroon-50 text-maroon-700 border-maroon-200/80',
    },
    {
      id: 'raas-garba',
      title: 'Raas Garba',
      subtitle: 'Swirling Rhythms & Gujarati Joy',
      date: 'Thursday, 28 January 2027',
      time: '9:00 PM',
      location: 'Our Residence',
      hosts: ['Deep M. Mistry', 'Pooja D. Mistry', 'Neha M. Mistry'],
      iconType: 'dandiya',
      dayTag: 'Day 2 • Dance Night',
      accentGradient: 'from-rose-50/70 via-[#FFFDF9] to-gold-50/60',
      badgeStyle: 'bg-gold-100/80 text-gold-800 border-gold-300/70',
    },
    {
      id: 'jan-prasthan',
      title: 'Jan Prasthan',
      subtitle: 'The Royal Wedding Procession',
      date: 'Friday, 29 January 2027',
      time: '1:00 PM',
      startingLocation: 'Kadodara',
      destination: 'Nani Valzar',
      hosts: [
        'Jenika Nirav Mistry (USA)',
        'Hiral Prashant Mistry (USA)',
      ],
      iconType: 'procession',
      dayTag: 'The Wedding Day • Baraat',
      accentGradient: 'from-maroon-100/40 via-[#FFFDF9] to-gold-100/60',
      badgeStyle: 'bg-maroon-700 text-gold-100 border-gold-400/60',
    },
  ],

  locations: [
    {
      id: 'kadodara',
      tag: 'Family Residence & Pre-Wedding Ceremonies',
      name: 'Santiniketan Bungalow, Kadodara.',
      shortDescription:
        'Our cherished family home hosting Ganesh Pujan, Geet Sandhya, Grah Shanti, Raas Garba, and the joyful departure of the Jan Prasthan.',
      details: 'Kadodara, Surat District, Gujarat',
      googleMapsUrl:
        'https://www.google.com/maps/place/Santiniketan+Bungalow/@21.1709682,72.966946,17z/data=!3m1!4b1!4m6!3m5!1s0x3be044ca809ef31b:0x9700c9fe4edd607a!8m2!3d21.1709682!4d72.9695209!16s%2Fg%2F11b8v9tnc4',
      iconType: 'residence',
    },
    {
      id: 'nani-valzar',
      tag: 'Sacred Wedding Destination',
      name: 'Nani Valzar, Gujarat.',
      shortDescription:
        'The auspicious destination for our wedding ceremony on Friday, 29 January 2027, where two families unite in love and sacred vows.',
      details: 'Nani Valzar, Navsari District, Gujarat',
      googleMapsUrl:
        'https://www.google.com/maps/place/Nani+Valzar,+Gujarat/@20.8116776,73.3155541,16.13z/data=!4m6!3m5!1s0x3be09ae08939537d:0x2b5a297a6c40a0ec!8m2!3d20.8140244!4d73.32076!16s%2Fg%2F12hr3npp5',
      iconType: 'destination',
    },
  ],

  // Existing Couple Photo Gallery (preserving existing image paths & folder structure)
  gallery: [
    {
      id: 'gal-1',
      url: '/images/couple-main.jpg',
      title: 'Jay & Shivangini',
      category: 'portraits',
      aspectRatio: 'tall',
      caption: 'Our favorite moment amidst nature’s tranquil green embrace.',
    },
    {
      id: 'gal-2',
      url: '/images/gallery-1.jpg',
      title: 'Gentle Whispers',
      category: 'moments',
      aspectRatio: 'square',
      caption: 'In your eyes, I found my calmest sanctuary.',
    },
    {
      id: 'gal-3',
      url: '/images/gallery-2.jpg',
      title: 'Traditional Elegance',
      category: 'ceremony',
      aspectRatio: 'tall',
      caption: 'Woven in silk, embroidered with love.',
    },
    {
      id: 'gal-4',
      url: '/images/gallery-3.jpg',
      title: 'Under Golden Lights',
      category: 'decor',
      aspectRatio: 'wide',
      caption: 'Fairy lights and floral blooms setting the stage for love.',
    },
    {
      id: 'gal-5',
      url: '/images/gallery-4.jpg',
      title: 'Laughter Unfiltered',
      category: 'moments',
      aspectRatio: 'square',
      caption: 'The joy that sparkles when we are together.',
    },
    {
      id: 'gal-6',
      url: '/images/gallery-5.jpg',
      title: 'Sacred Vows',
      category: 'ceremony',
      aspectRatio: 'tall',
      caption: 'Two souls, one sacred path illuminated by love.',
    },
    {
      id: 'gal-7',
      url: '/images/gallery-6.jpg',
      title: 'Floral Dreams',
      category: 'decor',
      aspectRatio: 'wide',
      caption: 'Delicate marigolds and jasmine petals blessing the evening.',
    },
    {
      id: 'gal-8',
      url: '/images/story-1.jpg',
      title: 'Hands Entwined',
      category: 'portraits',
      aspectRatio: 'square',
      caption: 'Held in love, now and for all our tomorrows.',
    },
  ],
};

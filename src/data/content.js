/* =========================================================================
   OLÉ 2027 — RANGREZ · CENTRAL CONTENT FILE
   -------------------------------------------------------------------------
   Edit text, links, images and contacts here. Components read from this
   file only, so you never need to touch layout code to update content.

   IMAGES
   - Put photos in /public/images/<folder>/ and set `src` to the path,
     e.g. src: '/images/gallery/01.jpg'
   - Leave `src: null` to show the designed placeholder.

   PLACEHOLDERS
   - Anything marked `placeholder: true` or written as "[ ... ]" is
     temporary. Replace it with organiser-approved content.
   ========================================================================= */

export const site = {
  name: 'OLÉ',
  year: '2027',
  theme: 'RANGREZ',
  themeDevanagari: 'रंगरेज़',
  logo: '/logo/ole27-rangrez-badge.webp',
  logoSmall: '/logo/ole27-rangrez-badge-sm.webp',
  // Portrait panel shown beside the menu links (desktop). `position` = which part of the photo stays in the crop.
  menuImage: { src: '/images/menu/dancer.webp', position: '34% center' },
  credit: { by: 'Snehil Singh', company: 'NIVANTH', url: 'https://nivanth.com' },
  copyright: '© OLÉ 2027. All rights reserved.', // [Placeholder — confirm wording / organisation name]
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About OLÉ' },
  { id: 'theme', label: 'Rangrez' },
  { id: 'editions', label: 'Past Editions' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'events', label: 'Events' },
  { id: 'contact', label: 'Contact' },
];

/* ----------------------------------------------------------------- HERO */
export const hero = {
  eyebrow: 'OLÉ 2027 presents',
  // Top-down vintage record player the OLÉ disc lifts out of.
  // `tonearm` is the same photo with only the arm kept, layered above the disc while it is seated.
  player: {
    src: '/images/hero/record-player.webp',
    tonearm: '/images/hero/record-player-tonearm.webp',
  },
  sideA: 'Side A — Rangrez',
  sideB: '2027 Edition',
};

/* ---------------------------------------------------------------- ABOUT */
// Only facts supplied by the organisers. Add more history here when available.
export const about = {
  heading: 'From Wilforia to Mumbai and beyond.',
  intro:
    'OLÉ originated from Wilforia. Since 2017, it has grown beyond its original setting and opened itself to Mumbai and beyond.',
  body: [
    'Born from the wild ideas, stubborn passion and sleepless creativity of Wilsonians, it has evolved with every generation, yet never lost its soul.',
    'Every theme left behind a piece of its spirit: Kaali Peeli’s nostalgia, Meraki’s artful chaos, Real Heroes’ courage, Double Decker’s madness, Banjaara’s wanderlust, Dobara’s rebirth and Lashkara’s sparkle. Year after year, OLÉ proves it’s more than a fest. It’s where every Wilsonian finds a little more of who they’re meant to be.',
  ],
  milestones: [
    { tag: 'Origin', title: 'Wilforia', text: 'Where OLÉ began.' },
    { tag: 'Since 2017', title: 'Mumbai & beyond', text: 'OLÉ opened itself beyond its original setting.' },
    { tag: 'Today', title: 'Themes & editions', text: 'An event that keeps evolving, edition after edition.' },
  ],
  photo: { src: '/images/about/campus-hd.jpg', alt: 'Heritage stone college building with red-tiled gables and an arched colonnade', position: '12% center' }, // position = which part of the photo stays in the arch
};

/* ---------------------------------------------------------------- THEME */
// Replace `writeUp` with the ORIGINAL Rangrez theme write-up (source of truth).
export const theme = {
  title: 'RANGREZ',
  gloss: 'rang · rez',
  placeholder: false,
  writeUp: [
    'Cultures once lived worlds apart, each with its own music and stories. Then the world began to meet itself, and somewhere between the familiar and the foreign, a new harmony was born. It is what defines Rangrez, and OLÉ 2027.',
    'Traditionally, a Rangrez dyes cloth. At OLÉ, it is the coming together of two worlds: the soul of Indian traditions and the spirit of Western expression, woven into something that belongs to neither alone, yet feels familiar to both. A sitar meeting an electric guitar. Neither culture giving way, both creating together.',
    'At OLÉ’s decennary, Rangrez celebrates this meeting of worlds, where neither has to disappear for the other to belong.',
    'Where the blue of the ocean meets the blue of the sky, and together, they become a story of their own...',
  ],
  // Dye colours used for the hanging fabric strips.
  dyes: [
    { name: 'Gulabi', color: '#E0337A', pattern: 'leheriya', image: '/images/dyes/gulabi.jpg', position: 'center' },
    { name: 'Haldi', color: '#EDB333', pattern: 'bandhani', image: '/images/dyes/haldi.jpg', position: 'center 45%' },
    { name: 'Neel', color: '#2F4C7A', pattern: 'stripe', image: '/images/dyes/neel.jpg', position: 'center 55%' },
    { name: 'Kesari', color: '#E86A2B', pattern: 'leheriya', image: '/images/dyes/kesari.jpg', position: 'center 30%' },
    { name: 'Hara', color: '#4D6A3A', pattern: 'bandhani', image: '/images/dyes/hara.jpg', position: 'center 55%' },
    { name: 'Lal', color: '#B3202E', pattern: 'chevron', image: '/images/dyes/lal.jpg', position: 'center 45%' },
  ],
  photos: [
    { src: '/images/theme/01-earrings.jpg', alt: 'Silver jhumka earrings resting on an open book with red fabric', position: 'center 55%' },
    { src: '/images/theme/02-denim.jpg', alt: 'Star-print denim with a lace trim and golden stitching' },
    { src: '/images/theme/03-vinyl.jpg', alt: 'Black vinyl record with a red label and glittery red stars' },
  ],
};

/* ------------------------------------------------------------- EDITIONS */
// Names and years supplied by organisers. Add `description` only from
// original event records; a null description shows nothing.
// `image` is the edition's square artwork; `lines` sets how the name breaks (default: one word per line).
export const editions = [
  { name: 'EK KHWAB', year: 2026, description: null, image: '/images/editions/ek-khwab.webp', alt: 'OLÉ 26 Ek Khwab logo: a dreamcatcher with a clock face, clouds and feathers', color: '#2F4C7A', ink: '#FFF6EA', pattern: 'halftone' },
  { name: 'LASHKARA', year: 2025, description: null, image: '/images/editions/lashkara.webp', alt: 'OLÉ 25 Lashkara logo in a gold-framed navy arch', color: '#6E1B26', ink: '#F3E9D8', pattern: 'chevron' },
  { name: 'DOBARA', year: 2024, description: null, image: '/images/editions/dobara.webp', alt: 'OLÉ Dobara 2023–2024 logo: a round badge with the Mumbai skyline', color: '#4D6A3A', ink: '#FFF6EA', pattern: 'bandhani' },
  { name: 'BANJAARA', year: 2023, description: null, image: '/images/editions/banjaara.webp', alt: 'OLÉ 2023 Banjaara logo in a yellow and blue oval', color: '#E86A2B', ink: '#1F1513', pattern: 'mirror' },
  { name: 'DOUBLE DECKER', year: 2022, description: null, image: '/images/editions/double-decker.webp', alt: 'OLÉ 2022 Double Decker logo between two red double-decker buses', color: '#C8282E', ink: '#FFF6EA', pattern: 'stripe' },
  { name: 'REWIND', year: 2021, description: null, image: '/images/editions/rewind.webp', alt: 'OLÉ Rewind logo, its letters filled with artwork from earlier editions', color: '#B3202E', ink: '#FFF6EA', pattern: 'halftone' },
  { name: 'MERAKI', year: 2020, description: null, image: '/images/editions/meraki.webp', alt: 'OLÉ Meraki logo on an ornate red, navy and cream card', color: '#E0337A', ink: '#FFF6EA', pattern: 'leheriya' },
  { name: 'GULLY SE DILLI', lines: ['GULLY', 'SE DILLI'], year: 2019, description: null, image: '/images/editions/gully-se-dilli-logo.webp', alt: 'OLÉ Gully se Dilli logo: a yellow and red number plate', color: '#E86A2B', ink: '#1F1513', pattern: 'chevron' },
  { name: 'KAALI PEELI', year: 2018, description: null, image: '/images/editions/kaali-peeli.webp', alt: 'OLÉ Kaali Peeli logo on a yellow number plate', color: '#F2C230', ink: '#1F1513', pattern: 'checks' },
];

/* -------------------------------------------------------------- GALLERY */
// Add up to any number of photos. `shape`: 'tall' | 'wide' | 'square' | 'big'
export const gallery = [
  { src: '/images/gallery/05.webp', alt: 'Two performers taking a selfie on stage with the crowd and edition banners behind them', caption: '', shape: 'big', position: 'center' },
  { src: '/images/gallery/01.webp', alt: 'Rapper performing in front of a cheering crowd', caption: '', shape: 'square', position: '50% center' },
  { src: '/images/gallery/06.webp', alt: 'Guitarist performing on stage', caption: '', shape: 'tall', position: '50% center' },
  { src: '/images/gallery/07.webp', alt: 'Dancer dipped in a spotlit pose, beside a performer in red light and a sun-ray crown', caption: '', shape: 'square', position: 'center' },
  { src: '/images/gallery/08.webp', alt: 'Collage of moments from the audience and backstage', caption: '', shape: 'square', position: 'center' },
  { src: '/images/gallery/09.webp', alt: 'Boxing match in the college courtyard', caption: '', shape: 'square', position: 'center' },
  { src: '/images/gallery/03.webp', alt: 'Audience watching a performance, beside a close-up of cold drink cans', caption: '', shape: 'big', position: 'center' },
  { src: '/images/gallery/10.webp', alt: 'Two dancers in traditional green and red attire', caption: '', shape: 'square', position: 'center' },
  { src: '/images/gallery/12.jpg', alt: 'Hosts on stage between trophies', caption: '', shape: 'square', position: '50% 40%' },
  { src: '/images/gallery/02.webp', alt: 'A performer handing over a gift, beside a performer on stage', caption: '', shape: 'big', position: 'center' },
  { src: '/images/gallery/04.webp', alt: 'Team on stage applauding, with the trophy being held up', caption: '', shape: 'square', position: 'center' },
  { src: '/images/gallery/11.webp', alt: 'Beatboxer performing with a pink mic cable', caption: '', shape: 'tall', position: '52% center' },
  { src: '/images/gallery/13.webp', alt: 'Host on stage under a ceiling of fairy lights and cloud decorations', caption: '', shape: 'square', position: '22% center' },
];

/* --------------------------------------------------------- EVENT INFO */
export const eventInfo = {
  details: [
    { label: 'Dates', value: '[To be announced]' },
    { label: 'Venue', value: 'Wilson College' },
    { label: 'Registration', value: 'Online — one form per event' },
  ],
  note: 'Registrations open on Google Forms. Each "Register" button opens the official form in a new tab.',
  departments: [
    {
      name: 'Performing Arts',
      color: '#E0337A',
      events: [
        { name: 'Band', form: 'https://docs.google.com/forms/d/1tQSNwL4Uh6xzfS8t5yxkdplWJwEHYKcS6xC-mXSIoJ0/viewform' },
        { name: 'Beat-boxing', form: 'https://docs.google.com/forms/d/1JS4OGNaSF6O2lY7RHjM5HB9T9GVSwDR15g-GPStdqK8/viewform' },
        { name: 'Classical Dance', form: 'https://docs.google.com/forms/d/1h5Kn_KswNjweQYzEDDAm5wxGL_Q9JIMvc5ThP-d7Kso/viewform' },
        { name: 'Fashion Show', form: 'https://docs.google.com/forms/d/1bHLcyObF1GlWZrBsNigjIJ1c-FuWSoMCn97R96BTuII/viewform' },
        { name: 'Group Dance', form: 'https://docs.google.com/forms/d/1EEva8L-QWVbiXHkh3KuAPHQC8Tff_9PSxbcEyiGhe_s/viewform' },
        { name: 'Music Production', form: 'https://docs.google.com/forms/d/106z_0V0NxbkYEYmKSwuFEh3WC1pH__z9RlajEvcXa-Y/viewform' },
        { name: 'Solo Dance', form: 'https://docs.google.com/forms/d/11sS7cMyJVFfz95_aWF8d9Iu9-Yiwcj-Vp4sqknGio8k/viewform' },
        { name: 'Solo Singing', form: 'https://docs.google.com/forms/d/1kuiimVSM7pwPMJ80eIzWYXJ4gwFwuOH-ysGVrzORwCs/viewform' },
        { name: 'Street Play', form: 'https://docs.google.com/forms/d/1m5D2y2mpTiALc4j7cFLinVwff92Rp3c_ZUkpYupf4G8/viewform' },
        { name: 'War of DJs', form: 'https://docs.google.com/forms/d/1c_5_o2GPD0-i8AhFiN_MY1eq3MKqSEmbMTBzkUQs2eg/viewform' },
      ],
    },
    {
      name: 'Fine Arts',
      color: '#EDB333',
      events: [
        { name: 'Canvas Painting', form: 'https://docs.google.com/forms/d/1qOb0xkmoHiuqGg3A-P8S0G9o4fJ5yow1OA-q7fCoMiI/viewform' },
        { name: 'Collage', form: 'https://docs.google.com/forms/d/1AXXxCaKmyZ2MDJ9bwzWEAy1BonGQY4Rx84nj_1MSe6I/viewform' },
        { name: 'Digital Art', form: 'https://docs.google.com/forms/d/10pQbfyk_I6ZF2iQq7kcVflHb9CRmOnvJcu_2MNKdy9w/viewform' },
        { name: 'Makeup', form: 'https://docs.google.com/forms/d/14j7rdc15auydR6dAA8h8EOF95ds9IYlAOGROFI5BnuI/viewform' },
        { name: 'Mehendi', form: 'https://docs.google.com/forms/d/1r8kwVl-ExSpSq3x1y03psuqBcDdrReW55TmkiTVPjlQ/viewform' },
        { name: 'Nail Art', form: 'https://docs.google.com/forms/d/1UBk00y_8YHnk35GUaVj9yS2T4l4YVWxIw4e4WgmrIM0/viewform' },
      ],
    },
    {
      name: 'Literary Arts',
      color: '#E86A2B',
      events: [
        { name: 'Debate', form: 'https://docs.google.com/forms/d/1DV7FlmfG0QdsUVLHM3uhEfcNvyE6IEol8VQWZhACH-I/viewform' },
        { name: 'Ink in Sync', form: 'https://docs.google.com/forms/d/1v8_YtxTNHrWdR-zwjeJRiJv5O8YSRDTtFUOtptpbA6g/viewform' },
        { name: 'JAM', form: 'https://docs.google.com/forms/d/1ceOQH5puUiMj1xQZ5uHcW9skq42mfP_PzHX4_h-ue6g/viewform' },
        { name: 'Poetry', form: 'https://docs.google.com/forms/d/1RgsxMy7UmbJmTV5JOHQBWLJND0awxAJDqgvjM948Tcw/viewform' },
        { name: 'Quiz', form: 'https://docs.google.com/forms/d/1MFW5wxjsa7z4vVtTtcDkiqwJfWZhZ1e_dS1KG45daRs/viewform' },
      ],
    },
    {
      name: 'Sports',
      color: '#4D6A3A',
      events: [
        { name: 'BGMI', form: 'https://docs.google.com/forms/d/1UabSk7fJJ0gQaTPv6dG4_-jS4Nz3y4EBbpo-ADPP3N0/viewform' },
        { name: 'Carrom', form: 'https://docs.google.com/forms/d/1X-Bni-sTGeOvHVABIqHz6TOyMw7nlIat8kft9X_wwC4/viewform' },
        { name: 'E-Football', form: 'https://docs.google.com/forms/d/1xraNQhucnyTA95xBxji1HD9rTLkwodLA0E638Vddn7I/viewform' },
        { name: 'Football', form: 'https://docs.google.com/forms/d/1__LIe-iPJfw3lNohrAd_pLtmvK02_rn5bQbmEVtlDUE/viewform' },
        { name: 'Table Tennis', form: 'https://docs.google.com/forms/d/1JxG7VvueLy6KpzlEX_1TUXiDgeT0tlSr2ffcITxZALQ/viewform' },
      ],
    },
  ],
};

/* -------------------------------------------------------------- CONTACT */
export const contacts = [
  { name: 'Roshan Shirdhankar', phone: '8446034781' },
  { name: 'Vidhi Soni', phone: '9022785644' },
  { name: 'Vivaan Salve', phone: '9769318090' },
  { name: 'Uyainah Shaikh', phone: '9321729020' },
];

export const emails = [
  'marketing.ole27@gmail.com',
  'oleprwilsoncollege@gmail.com',
  'ole27.hospitality@gmail.com',
];

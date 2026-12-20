// All the text and links for the site live here, so they are easy to edit.

export const links = {
  github: 'https://github.com/muskan-abro',
  linkedin: 'https://www.linkedin.com/in/muskan-abro-/',
  behance: 'https://www.behance.net/muskanabro',
  email: 'mailto:muskanabro565@gmail.com',
  // Put your CV file in the "public" folder with exactly this name.
  cv: '/Muskan-Abro-CV.pdf',
};

export const heroWords = ['brands', 'logos', 'social posts', 'websites'];

export const tools = {
  design: ['Adobe Illustrator', 'Figma', 'Canva'],
  code: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Firebase', 'WordPress'],
};

export const projects = [
  {
    id: 'vanity',
    title: 'Vanity Salon & Spa',
    description:
      'Client website for a salon chain in Karachi, Lahore and Faisalabad — services, online booking and gallery.',
    stack: 'Design & build · WordPress · Elementor · WooCommerce',
    image: '/images/portfolio/project-vanity.jpg',
    live: 'https://www.vanitysalons.pk/',
    code: null,
  },
  {
    id: 'hpdc',
    title: 'Halal Products Development Company',
    description:
      'Corporate website for HPDC, a Saudi company in the halal products industry. I built the front-end as an intern at 360 Expert.',
    stack: 'Front-end · Next.js · React',
    image: '/images/portfolio/project-hpdc.jpg',
    live: 'https://hpdc.sa/en',
    code: null,
  },
  {
    id: 'aurax',
    title: 'AuraX — UX analytics with heatmaps',
    description:
      'My final year project: tracks clicks and scrolls on any site and turns them into heatmaps, so designers see where users get stuck.',
    stack: 'Full-stack · React · Node.js · MongoDB · D3.js',
    image: '/images/portfolio/project-aurax.jpg',
    live: 'https://aurax.info/',
    code: 'https://github.com/muskan-abro/fyp-project',
  },
  {
    id: 'lushlooks',
    title: 'Lush Looks Salon',
    description: 'An animated, responsive salon site with booking, service menu and testimonials.',
    stack: 'Front-end · React · CSS Modules · Vite',
    image: '/images/portfolio/project-lushlooks.jpg',
    live: 'https://lushlooks-salon.vercel.app/',
    code: 'https://github.com/muskan-abro/lushlooks-salon',
  },
];

// Behance projects shown as stacked cards in the "Design work" section.
export const designs = [
  {
    id: 'solh',
    title: 'SOLH Skincare',
    type: 'Brand identity & packaging',
    description: 'Logo, colours and packaging for a natural skincare line, from the scrub box to the jar label.',
    tags: 'Illustrator · Photoshop · Packaging mockups',
    image: '/images/portfolio/behance-solh.jpg',
    link: 'https://www.behance.net/gallery/257764227/SOLH-Skincare-Brand-Identity-Packaging-Design',
  },
  {
    id: '717',
    title: '717 Salon',
    type: 'Brand identity & print collateral',
    description: 'A bold gold-on-black identity for a salon, carried through deal flyers, menus and print pieces.',
    tags: 'Illustrator · Print design',
    image: '/images/portfolio/behance-717.jpg',
    link: 'https://www.behance.net/gallery/257734145/717-Salon-Brand-Identity-Print-Collateral',
  },
  {
    id: 'shelfie',
    title: 'Shelfie',
    type: 'UX/UI case study · E-book app',
    description: '"A little more room for your next chapter." An e-book app that makes finding, saving and reading books feel easy.',
    tags: 'Figma · UX research · UI design',
    image: '/images/portfolio/behance-shelfie.jpg',
    link: 'https://www.behance.net/gallery/217144983/E-Book-App-UXUI-Design-Online-Library-App-Case-Study',
  },
  {
    id: 'wal',
    title: 'Write A Letter (WAL)',
    type: 'Monogram logo design',
    description: 'A calligraphic WAL monogram for a brand that sends old-school letters to loved ones.',
    tags: 'Illustrator · Calligraphy · Logo',
    image: '/images/portfolio/behance-wal.jpg',
    link: 'https://www.behance.net/gallery/257765249/Write-A-Letter-(WAL)-Monogram-Logo-Design',
  },
  {
    id: 'social',
    title: 'Social Media Design',
    type: 'More work',
    description: 'Posts, offers and ads for salons, solar energy and digital agencies.',
    tags: 'Illustrator · Canva · Social media',
    image: '/images/portfolio/behance-social.jpg',
    link: 'https://www.behance.net/gallery/207362777/Social-Media-Design-More-Work',
  },
];

export const services = [
  {
    title: 'Brand & graphic design',
    text: 'Logos, brand identities, social media creatives and print for salons, academies and small businesses.',
    tools: 'Illustrator · Figma · Canva',
  },
  {
    title: 'Web development',
    text: 'Responsive React and Next.js front-ends, Node and Express back-ends, and APIs wired up end to end.',
    tools: 'React · Next.js · Node.js · MongoDB · Firebase',
  },
  {
    title: 'UI/UX design',
    text: 'Wireframes, prototypes and interfaces that are easy to use, designed with the build in mind.',
    tools: 'Figma',
  },
];

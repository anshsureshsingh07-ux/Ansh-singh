import {
  AIProject,
  BookLore,
  CharacterSummary,
  SphereProduct,
  WritingMilestone,
} from '../types';

import lostSoulCoverImg from '../assets/images/lost_soul_cover_1786097505761.jpg';
import tlsotVol2CoverImg from '../assets/images/tlsot_vol2_cover_1786964240599.jpg';
import untilDeathCoverImg from '../assets/images/until_death_cover_1786097518804.jpg';

export const AUTHOR_INFO = {
  name: 'Ansh Singh',
  roleHeadline: 'Author | Founder | AI Developer',
  heroStatement: 'Building ideas, writing worlds, and developing intelligent experiences.',
  location: 'Surat, Gujarat, India',
  authorImage:
    "https://gxybmdwkmhlycfpncnmi.supabase.co/storage/v1/object/public/ansh'/WIN_20260807_15_25_04_Pro.jpg",
  shortBio:
    'I work across two complementary disciplines: crafting imaginative fiction and engineering software systems powered by artificial intelligence.',
  biographyParagraphs: [
    'I am Ansh Singh, an author, founder, and AI developer based in Surat, India. My work sits at the intersection of speculative storytelling and applied software engineering—building narrative universes on the page while designing intelligent digital products in code.',
    'As a writer, I focus on epic fantasy world-building and emotionally driven character arcs. My debut paperback, The Lost Soul of Throne (Volume 1), launched on Amazon, with Volume 2 scheduled for March 2027 alongside my ongoing manuscript Until Death Found Us Again.',
    'As a builder and founder, I spend my time researching conversational AI interfaces, personal assistant architectures, and foundational web platforms—including Arthur, Syra, Loopin AI, and the broader Sphere digital ecosystem.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Entrepreneurship',
      detail: 'Conceiving long-term product ecosystems like Sphere and Loopin from first principles—moving deliberately from architecture to working prototypes.',
    },
    {
      index: '02',
      title: 'Artificial Intelligence',
      detail: 'Designing conversational assistants and intelligent interfaces (Arthur, Syra, Loopin AI) focused on clarity, context retention, and human-centered interaction.',
    },
    {
      index: '03',
      title: 'Software Development',
      detail: 'Building responsive full-stack web applications with TypeScript, React, modern APIs, and clean minimalist interface systems.',
    },
    {
      index: '04',
      title: 'Literature',
      detail: 'Writing multi-volume fantasy sagas and reincarnation drama where intricate lore, political stakes, and emotional truth endure.',
    },
  ],
  philosophy:
    'Stories have the power to outlive their creators. Whether in prose or in software, I aim to build worlds and experiences people remember.',
  socials: {
    instagram: 'https://instagram.com',
    twitter: 'https://x.com',
    github: 'https://github.com',
    email: 'anshsureshsingh07@gmail.com',
  },
};

export const WRITING_MILESTONES: WritingMilestone[] = [
  {
    era: 'Foundations',
    title: 'Early World-Building & Drafting',
    description:
      'Began drafting original fantasy universes and reincarnation narratives, establishing core magic rules, dynasties, and character arcs.',
  },
  {
    era: '16 August Launch',
    title: 'The Lost Soul of Throne (Volume 1) Paperback',
    description:
      'Published Volume 1 of The Lost Soul of Throne as a physical Paperback Edition, exclusively available on Amazon.',
  },
  {
    era: 'Active Manuscript',
    title: 'Until Death Found Us Again',
    description:
      'Continuing development on a fantasy romance and reincarnation drama following Ren Takahashi and Yuki Aizawa across lifetimes.',
  },
  {
    era: 'March 2027',
    title: 'The Lost Soul of Throne — Volume 2',
    description:
      'Upcoming second volume of the flagship fantasy saga, expanding the fractured Dominion of Valyria and awakening shadow dragon lore.',
  },
];

export const BOOKS_DATA: Record<'lostSoul' | 'lostSoulVol2' | 'untilDeath', BookLore> = {
  lostSoul: {
    id: 'lostSoul',
    volumeNumber: 1,
    title: 'The Lost Soul of Throne (Volume 1)',
    genre: 'Epic Fantasy Saga',
    status: 'Published · Amazon Paperback',
    releaseNote: 'Launched 16th August (Birthday Launch)',
    subtitle: 'A vast fantasy saga of kingdoms, ancient magic, and political destiny',
    tagline: 'Every decision changes the fate of an entire world.',
    coverImage: lostSoulCoverImg,
    amazonUrl: 'https://www.amazon.com',
    releaseAnnouncement: {
      isAnnounced: true,
      isLaunched: true,
      format: 'Paperback Edition',
      volume: 'Volume 1',
      releaseDate: '16th August (Birthday Launch)',
      exclusivePlatform: 'Amazon',
      details:
        "Volume 1 of 'The Lost Soul of Throne' is published as a physical Paperback Edition on Amazon.",
      amazonUrl: 'https://www.amazon.com',
    },
    description:
      'A vast fantasy saga filled with kingdoms, political intrigue, ancient powers, legendary warriors, dragons, gods, betrayal, sacrifice, and the struggle for the throne. Every decision changes the fate of an entire world.',
    highlights: [
      'Paperback Edition on Amazon',
      'The Aetherium Resonance Magic System',
      'Four Major Realms of Valyria',
      'House Aurelius & House Frostfang',
    ],
    magicSystem: {
      name: 'The Aetherium Resonance',
      description:
        'Magic in the realm is drawn from primal dragon bloodlines and celestial alignment. Wielders harness ambient energy through sacred runes.',
      elements: [
        { name: 'Solar Blaze', power: 'Destructive elemental flame forged in stellar cores', color: '#a78bfa' },
        { name: 'Void Weaving', power: 'Bending shadow, space, and memory to slip past defenses', color: '#8b5cf6' },
        { name: 'Dragon-Bond', power: 'Telepathic synergy with legendary apex wyrms', color: '#c4b5fd' },
        { name: 'Celestial Aegis', power: 'Unbreakable barrier forged from starlight and ancient vows', color: '#7c3aed' },
      ],
    },
    kingdomMap: {
      regions: [
        {
          name: 'Valyria Dominion',
          ruler: 'High Sovereign Aurelius',
          climate: 'Volcanic Crags & Floating Spires',
          description: 'Heartland of dragon lords and ancient rune smiths.',
        },
        {
          name: 'Aethelgard Reach',
          ruler: 'Queen Valeriana',
          climate: 'Borealis Glaciers & Frostwood',
          description: 'Fortified northern bastion guarding against shadow behemoths.',
        },
        {
          name: 'Solaris Citadel',
          ruler: 'Council of the Seven Sun Warlords',
          climate: 'Golden Dunes & Oasis Palaces',
          description: 'Trade capital rich in magic crystals and political secrets.',
        },
        {
          name: 'The Sunken Marches',
          ruler: 'Forgotten Siren King',
          climate: 'Mist-shrouded wetlands',
          description: 'Untamed wildlands housing submerged temples and forbidden archives.',
        },
      ],
    },
    familyTrees: [
      {
        houseName: 'House Aurelius',
        motto: 'Through Fire, We Prevail',
        members: ['High Sovereign Aurelius', 'Lord Kaelen the Unyielding', 'Lady Lyra of the Eclipse'],
      },
      {
        houseName: 'House Frostfang',
        motto: 'Winter Remembers All',
        members: ['Queen Valeriana', 'Prince Eric the Shieldbearer', 'Commander Bryn'],
      },
    ],
  },
  lostSoulVol2: {
    id: 'lostSoulVol2',
    volumeNumber: 2,
    title: 'The Lost Soul of Throne: Volume 2',
    genre: 'Epic High Fantasy Saga',
    status: 'Coming March 2027',
    releaseNote: 'Scheduled Release · March 2027',
    subtitle: 'The saga continues: As ancient thrones shatter, primal shadow dragons awaken',
    tagline: 'When kingdoms fall to ash, legends rise from starlight.',
    coverImage: tlsotVol2CoverImg,
    description:
      'Following the explosive climax of Volume 1, Kaelen Aurelius must navigate the fractured Dominion of Valyria as shadows seep across the borderlands. With forbidden dragon bonds testing his loyalty and a clandestine insurrection rising within the Solaris Council, Volume 2 escalates the saga into all-out magical warfare.',
    highlights: [
      'Official Volume 2 Continuation',
      'Eclipse Dragon-Resonance Lore',
      'The Abyssal Rift & Solaris Under-Citadel',
      'Scheduled for March 2027',
    ],
    magicSystem: {
      name: 'Eclipse Dragon-Resonance',
      description:
        'An ancient dual-energy paradigm combining celestial radiant light with eclipse shadow fire, previously thought to be extinct.',
      elements: [
        { name: 'Eclipse Nova', power: 'Superheated black flame that nullifies enemy magical wards', color: '#a855f7' },
        { name: 'Solar Starlight', power: 'Piercing celestial rays capable of healing shattered bonds', color: '#c4b5fd' },
        { name: 'Mind-Echo Telepathy', power: 'Subconscious communication across entire dragon squadrons', color: '#8b5cf6' },
        { name: 'Titan Shroud', power: 'Gravitational shockwaves summoned from planetary tides', color: '#7c3aed' },
      ],
    },
    kingdomMap: {
      regions: [
        {
          name: 'Valyria Dominion (Fractured)',
          ruler: 'Lord Kaelen Aurelius',
          climate: 'Smoking Calderas & Sky Fortresses',
          description: 'The war-torn capital struggling to rebuild its fallen dragon sanctuaries.',
        },
        {
          name: 'The Abyssal Rift',
          ruler: 'The Shadow Sovereign',
          climate: 'Endless Twilight & Obsidian Canyons',
          description: 'A forbidden zone where banished deities slumber in stasis.',
        },
        {
          name: 'Solaris Under-Citadel',
          ruler: 'Rebel Sun Guild',
          climate: 'Subterranean Crystal Caverns',
          description: 'A clandestine network of rogue spellcasters plotting against the Throne.',
        },
        {
          name: 'Frostwood Frontier',
          ruler: 'Commander Bryn of Frostfang',
          climate: 'Permafrost & Auroral Spires',
          description: 'The defensive frontline bracing for the coming eclipse invasion.',
        },
      ],
    },
    familyTrees: [
      {
        houseName: 'House Aurelius (Reformed)',
        motto: 'From Ash, We Reign Supreme',
        members: ['Lord Kaelen Aurelius', 'Lady Lyra the Shadow Weaver', 'The Primordial Dragon Ignis'],
      },
      {
        houseName: 'The Eclipse Concordat',
        motto: 'Darkness Is the Truest Light',
        members: ['High Inquisitor Morzan', 'Lady Vespera', 'The Shadow Beast Malakor'],
      },
    ],
  },
  untilDeath: {
    id: 'untilDeath',
    title: 'Until Death Found Us Again',
    genre: 'Fantasy Romance · Reincarnation · Drama',
    status: 'In Development',
    subtitle: 'A sweeping tale of love, tragedy, reincarnation, and hope across lifetimes',
    tagline: 'Separated by destiny, reunited by fate.',
    coverImage: untilDeathCoverImg,
    description:
      'Ren Takahashi and Yuki Aizawa never confessed their love before tragedy separated them forever. Reborn into a new world, destiny gives them another chance—but fate refuses to make it easy. A sweeping tale of love, sacrifice, reincarnation, and hope across lifetimes.',
    highlights: [
      'Dual-Timeline Narrative (Tokyo & Aethelgard)',
      'Character Arcs: Ren Takahashi & Yuki Aizawa',
      'Reincarnation & Celestial Magic',
    ],
  },
};

export const CHARACTERS_DATA: CharacterSummary[] = [
  {
    id: 'kaelen',
    name: 'Kaelen Aurelius',
    role: 'Crown Heir & Dragon Wielder',
    bookTitle: 'The Lost Soul of Throne (Volume 1)',
    affinity: 'Fire & Starlight',
    quote: 'A crown is not a symbol of power, but a heavy vow to protect those who cannot stand.',
    description:
      'Determined, honorable, and burdened by an ancient bloodline, Kaelen seeks to unite shattered kingdoms before darkness consumes them.',
  },
  {
    id: 'lyra',
    name: 'Lady Lyra of Eclipse',
    role: 'High Spymaster of Solaris',
    bookTitle: 'The Lost Soul of Throne (Volume 1)',
    affinity: 'Shadow Void',
    quote: 'In the court of kings, secrets are sharper than any Valyrian steel blade.',
    description: 'A brilliant strategist operating in the shadows to protect the realm from silent betrayals.',
  },
  {
    id: 'ren',
    name: 'Ren Takahashi',
    role: 'Reincarnated Swordmaster',
    bookTitle: 'Until Death Found Us Again',
    affinity: 'Memories & Wind Blade',
    quote: 'I searched through a thousand silent nights just to hear your voice once more.',
    description:
      'Carrying memories of his past life, Ren navigates a foreign fantasy world with one burning mission: protecting Yuki.',
  },
  {
    id: 'yuki',
    name: 'Yuki Aizawa',
    role: 'Celestial Weaver',
    bookTitle: 'Until Death Found Us Again',
    affinity: 'Light & Starlight Harmony',
    quote: 'Fate may pull us apart, but love is the one bond even death cannot break.',
    description:
      'Gentle yet fierce when protecting loved ones, Yuki awakens ancient celestial magic as her memories slowly return.',
  },
];

export const AI_LAB_PROJECTS: AIProject[] = [
  {
    id: 'arthur',
    code: '01',
    name: 'Arthur',
    category: 'Personal AI Assistant',
    status: 'Prototype',
    summary:
      'A personal AI assistant project with an intelligent personality, conversational capabilities, and an evolving assistant interface.',
    description:
      'Arthur explores how a personal AI companion can maintain structured persona consistency, disciplined reasoning, and natural conversational flow inside a distraction-free workspace interface.',
    completedFeatures: [
      'Core conversational interface prototype and persona tone definition',
      'Prompt-routing structure for structured dialogue turns',
    ],
    prototypeFeatures: [
      'Evolving assistant UI layout and response formatting tests',
      'Context-aware conversation memory experiments',
    ],
    plannedFeatures: [
      'Persistent user preference memory across sessions',
      'Modular tool execution and personal workflow automation',
    ],
    architectureFocus: ['Conversational Design', 'Persona Alignment', 'Interface Engineering'],
  },
  {
    id: 'syra',
    code: '02',
    name: 'Syra',
    category: 'Personal AI Assistant',
    status: 'Prototype',
    summary:
      'A personal AI assistant project focused on an approachable interface, conversational intelligence, and digital assistance.',
    description:
      'Syra is designed around clarity and warmth—lowering the friction between everyday questions and structured digital assistance through an approachable, responsive conversational layer.',
    completedFeatures: [
      'Interface concept and approachable conversational UX guidelines',
      'Initial natural-language response flows',
    ],
    prototypeFeatures: [
      'Interactive dialogue states and adaptive prompt suggestions',
      'Daily task guidance and summarization experiments',
    ],
    plannedFeatures: [
      'Multi-modal input exploration and voice-friendly cadence',
      'Cross-device synchronization for personal reminders and notes',
    ],
    architectureFocus: ['Human-Centered UX', 'Dialogue Systems', 'Digital Assistance'],
  },
  {
    id: 'loopin-ai',
    code: '03',
    name: 'Loopin AI',
    category: 'AI Ecosystem',
    status: 'In Development',
    summary: 'The artificial intelligence initiative within the Loopin ecosystem.',
    description:
      'Loopin AI serves as the intelligence layer powering smart workflows, assistive content understanding, and connected experiences across the Loopin product vision.',
    completedFeatures: [
      'Core initiative scope and ecosystem integration blueprint',
    ],
    prototypeFeatures: [
      'API orchestration patterns for assistive workflows',
      'Shared model abstraction layer for ecosystem apps',
    ],
    plannedFeatures: [
      'Unified intelligence services embedded across Loopin tools',
      'Privacy-conscious context sharing within the ecosystem',
    ],
    architectureFocus: ['Ecosystem Intelligence', 'API Orchestration', 'Applied AI'],
  },
  {
    id: 'sphere-ai',
    code: '04',
    name: 'Sphere',
    category: 'Social & AI Platform',
    status: 'In Development',
    summary:
      'A social platform project with AI-powered capabilities and a developing digital ecosystem.',
    description:
      'Sphere combines social connectivity with intelligent discovery and assistance—serving as the flagship pillar of a multi-product digital ecosystem.',
    completedFeatures: [
      'Ecosystem product taxonomy across 6 distinct Sphere services',
      'Core Sphere Social foundation architecture',
    ],
    prototypeFeatures: [
      'Feed layout and community interaction prototypes for Sphere Social',
      'AI-assisted content discovery and moderation workflows',
    ],
    plannedFeatures: [
      'Interconnected identity across Social, Browser, Mail, Storage, Hosting, and Search',
      'Public developer and user rollout milestones',
    ],
    architectureFocus: ['Platform Architecture', 'AI Discovery', 'Ecosystem Design'],
    linkedSectionId: 'projects',
  },
  {
    id: 'other-experiments',
    code: '05',
    name: 'Other Experiments',
    category: 'Research & Prototypes',
    status: 'Planned',
    summary:
      'A flexible research sandbox for future AI experiments, interface prototypes, and exploratory developer tools.',
    description:
      'An ongoing laboratory space dedicated to testing emerging model capabilities, creative writing utilities, structured reasoning evaluations, and experimental web interfaces before they graduate into standalone products.',
    completedFeatures: [
      'Ongoing internal benchmarking and interface sketches',
    ],
    prototypeFeatures: [
      'Experimental prompt evaluation workflows and UI micro-interactions',
    ],
    plannedFeatures: [
      'Author-centric world-building consistency tools',
      'Open experimental releases as prototypes mature',
    ],
    architectureFocus: ['R&D Sandbox', 'Rapid Prototyping', 'Applied Research'],
  },
];

export const SPHERE_ECOSYSTEM_PRODUCTS: SphereProduct[] = [
  {
    id: 'sphere-social',
    index: '01',
    name: 'Sphere Social',
    domain: 'Social Networking Platform',
    status: 'In Development',
    tagline: 'Community-first social interaction enhanced with intelligent discovery.',
    description:
      'The primary active build inside the Sphere ecosystem—focused on clean feeds, meaningful creator conversations, and AI-assisted moderation and discovery.',
    currentProgress: [
      'Core feed and profile architecture under active development',
      'Interaction model and community safety specifications defined',
    ],
    plannedCapabilities: [
      'AI-assisted topic discovery and signal-over-noise curation',
      'Unified Sphere identity integration',
    ],
  },
  {
    id: 'sphere-browser',
    index: '02',
    name: 'Sphere Browser',
    domain: 'Web Browsing Platform',
    status: 'Planned',
    tagline: 'A focused browsing environment designed around speed, privacy, and intelligent context.',
    description:
      'A planned web browsing platform engineered to integrate seamlessly with Sphere Search and AI-assisted research workflows.',
    currentProgress: ['Conceptual product architecture and feature scope outlined'],
    plannedCapabilities: [
      'Distraction-free reading mode and workspace tabs',
      'Native integration with Sphere Search and Sphere Storage',
    ],
  },
  {
    id: 'sphere-mail',
    index: '03',
    name: 'Sphere Mail',
    domain: 'Email Service',
    status: 'Planned',
    tagline: 'Clean, structured correspondence designed for modern communication.',
    description:
      'A planned email service emphasizing calm inbox organization, reliable delivery, and optional intelligent triage.',
    currentProgress: ['Product role and ecosystem interoperability defined'],
    plannedCapabilities: [
      'Minimalist reading and composition workspace',
      'Priority threading and attachment sync with Sphere Storage',
    ],
  },
  {
    id: 'sphere-storage',
    index: '04',
    name: 'Sphere Storage',
    domain: 'Digital File Storage',
    status: 'Planned',
    tagline: 'Structured cloud storage built as the file backbone for Sphere.',
    description:
      'A planned digital file storage service designed to hold documents, media, and project assets across all Sphere applications.',
    currentProgress: ['Storage abstraction and access boundaries mapped in roadmap'],
    plannedCapabilities: [
      'Organized personal and project vaults',
      'Direct asset linking for Sphere Mail and Sphere Hosting',
    ],
  },
  {
    id: 'sphere-hosting',
    index: '05',
    name: 'Sphere Hosting',
    domain: 'Website Hosting Infrastructure',
    status: 'Planned',
    tagline: 'Developer-friendly static and full-stack web deployment infrastructure.',
    description:
      'A planned hosting infrastructure layer aimed at simplifying how independent creators and developers publish websites and web applications.',
    currentProgress: ['Infrastructure requirements and developer workflow scoped'],
    plannedCapabilities: [
      'Streamlined deployment pipelines for modern web apps',
      'Domain routing and edge delivery architecture',
    ],
  },
  {
    id: 'sphere-search',
    index: '06',
    name: 'Sphere Search',
    domain: 'Search Engine',
    status: 'Planned',
    tagline: 'Fast, structured information retrieval without clutter.',
    description:
      'A planned search engine built to surface direct, high-signal web results and connect cleanly with Sphere Browser.',
    currentProgress: ['Information retrieval architecture under early research'],
    plannedCapabilities: [
      'Clean result presentation without visual noise',
      'Optional AI-assisted synthesis paired with source citations',
    ],
  },
];

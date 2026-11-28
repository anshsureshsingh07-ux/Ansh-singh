export type ProjectStatus = 'Implemented' | 'Prototype' | 'In Development' | 'Planned';

export interface CharacterSummary {
  id: string;
  name: string;
  role: string;
  bookTitle: string;
  affinity: string;
  quote: string;
  description: string;
}

export interface BookLore {
  id: string;
  volumeNumber?: number;
  title: string;
  genre: string;
  status: string;
  releaseNote?: string;
  subtitle: string;
  tagline: string;
  description: string;
  coverImage: string;
  amazonUrl?: string;
  releaseAnnouncement?: {
    isAnnounced: boolean;
    isLaunched?: boolean;
    format: string;
    volume: string;
    releaseDate: string;
    exclusivePlatform: string;
    details: string;
    amazonUrl?: string;
  };
  magicSystem?: {
    name: string;
    description: string;
    elements: { name: string; power: string; color: string }[];
  };
  kingdomMap?: {
    regions: { name: string; description: string; ruler: string; climate: string }[];
  };
  familyTrees?: {
    houseName: string;
    motto: string;
    members: string[];
  }[];
  highlights: string[];
}

export interface AIProject {
  id: string;
  code: string;
  name: string;
  category: 'Personal AI Assistant' | 'AI Ecosystem' | 'Social & AI Platform' | 'Research & Prototypes';
  status: ProjectStatus;
  summary: string;
  description: string;
  completedFeatures: string[];
  prototypeFeatures: string[];
  plannedFeatures: string[];
  architectureFocus: string[];
  linkedSectionId?: string;
}

export interface SphereProduct {
  id: string;
  index: string;
  name: string;
  domain: string;
  status: Extract<ProjectStatus, 'In Development' | 'Planned' | 'Implemented'>;
  tagline: string;
  description: string;
  currentProgress: string[];
  plannedCapabilities: string[];
}

export interface WritingMilestone {
  era: string;
  title: string;
  description: string;
}

import rawAboutData from '../../data/about/about.json';

export type MilestoneCategory =
  | 'academic'
  | 'research'
  | 'leadership'
  | 'event'
  | 'work'
  | 'award'
  | 'teaching'
  | 'project';

export interface AboutMilestone {
  id: string;
  date: string;
  category: MilestoneCategory;
  title: string;
  description: string;
}

export interface AboutImage {
  src: string;
  alt: {
    pt: string;
    en: string;
  };
  caption: {
    pt: string;
    en: string;
  };
}

export interface AboutYearLocale {
  headline: string;
  summary: string;
  narrative?: string[];
  milestones: AboutMilestone[];
}

export interface AboutYearEntry {
  year: string;
  pt: AboutYearLocale;
  en: AboutYearLocale;
  images: AboutImage[];
}

export interface AboutIntroLocale {
  title: string;
  subtitle: string;
  paragraphs: string[];
  timelinePrompt: string;
}

export interface AboutData {
  meta: {
    entryPoint: {
      pt: string;
      en: string;
    };
    contacts: {
      industry: {
        label: { pt: string; en: string };
        email: string;
      };
      research: {
        label: { pt: string; en: string };
        email: string;
      };
    };
  };
  intro: {
    pt: AboutIntroLocale;
    en: AboutIntroLocale;
  };
  timeline: AboutYearEntry[];
}

const normalizeImagePath = (src: string): string =>
  src.startsWith('images/') ? `/about/${src.slice('images/'.length)}` : src;

const parsed = rawAboutData as AboutData;

export const aboutData: AboutData = {
  ...parsed,
  timeline: parsed.timeline.map((entry) => ({
    ...entry,
    images: entry.images.map((img) => ({
      ...img,
      src: normalizeImagePath(img.src),
    })),
  })),
};

export const categoryLabels: Record<
  MilestoneCategory,
  { pt: string; en: string }
> = {
  academic: { pt: 'Acadêmico', en: 'Academic' },
  research: { pt: 'Pesquisa', en: 'Research' },
  leadership: { pt: 'Liderança', en: 'Leadership' },
  event: { pt: 'Evento', en: 'Event' },
  work: { pt: 'Experiência', en: 'Work' },
  award: { pt: 'Premiação', en: 'Award' },
  teaching: { pt: 'Ensino', en: 'Teaching' },
  project: { pt: 'Projeto', en: 'Project' },
};

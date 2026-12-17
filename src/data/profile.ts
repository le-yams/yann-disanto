// Contenu du profil, dans les deux langues : liens, accroche, parcours, compétences, formation.
// Source : profil LinkedIn de Yann (exporté le 2026-12-17) et ses réponses de la session 3.
// Décision 6 : ni adresse e-mail, ni téléphone, ni commune ; la région seulement.
import type { Locale } from '../i18n/ui';

export type Localized = Record<Locale, string>;

export const links = {
  linkedin: 'https://www.linkedin.com/in/yann-d-19851110',
  github: 'https://github.com/le-yams',
} as const;

export const region: Localized = {
  en: 'Occitanie, France',
  fr: 'Occitanie, France',
};

// Ligne d'expertise, sous l'intitulé (décision 2) : l'IA comme outil au service du savoir-faire et de l'équipe
// (formulation validée par Yann, session 3).
export const expertise: Localized = {
  en: 'I build back-end services and web applications. I use AI as a tool that serves my experience and my team, with the same rigor I bring to the rest of my code.',
  fr: 'Je conçois des services back-end et des applications web. J’utilise l’IA comme un outil au service de mon savoir-faire et de mon équipe, avec la même rigueur que pour le reste de mon code.',
};

// Résumé de l'accueil, section « now ».
export const now: Localized = {
  en: 'Currently a senior fullstack developer at Agicap. Before that, ten years as an expert software engineer at Orange, and almost ten years writing about Java on Developpez.com.',
  fr: 'Aujourd’hui développeur fullstack senior chez Agicap. Auparavant, dix ans comme ingénieur logiciel expert chez Orange, et près de dix ans à écrire sur Java pour Developpez.com.',
};

// Technologies mises en avant (réponse de Yann, session 3).
export const stack = ['C# / .NET', 'Go', 'TypeScript', 'Java', 'Scala', 'Claude Code'] as const;

export interface Experience {
  company: string;
  role: Localized;
  // Mois de début et de fin, au format AAAA-MM ; pas de fin pour le poste actuel.
  start: string;
  end?: string;
  location?: Localized;
  summary: Localized;
}

// Postes détaillés, du plus récent au plus ancien.
export const experiences: Experience[] = [
  {
    company: 'Agicap',
    role: { en: 'Senior Fullstack Developer', fr: 'Développeur fullstack senior' },
    start: '2021-11',
    summary: {
      en: 'Fullstack development on Agicap’s cash management platform.',
      fr: 'Développement fullstack sur la plateforme de gestion de trésorerie d’Agicap.',
    },
  },
  {
    company: 'Orange',
    role: { en: 'Expert Software Engineer', fr: 'Ingénieur logiciel expert' },
    start: '2017-02',
    end: '2021-11',
    location: { en: 'Blagnac, near Toulouse', fr: 'Blagnac, près de Toulouse' },
    summary: {
      en: 'Internal applications for the Orange group at the DTSI build center, in Scrum teams with a DevOps culture.',
      fr: 'Applications internes pour le groupe Orange au centre de build de la DTSI, en équipes Scrum, avec une culture DevOps.',
    },
  },
  {
    company: 'Orange Business Services',
    role: { en: 'Expert Software Engineer', fr: 'Ingénieur logiciel expert' },
    start: '2011-09',
    end: '2017-01',
    location: { en: 'Sophia Antipolis', fr: 'Sophia Antipolis' },
    summary: {
      en: 'Java software engineering for Orange’s business services.',
      fr: 'Ingénierie logicielle Java pour les services aux entreprises d’Orange.',
    },
  },
];

// Débuts de carrière, en une ligne (choix de Yann : récent détaillé, ancien résumé).
export const earlier: Localized = {
  en: '2004–2011: software engineer at SICPA (Lausanne) and consultant at M‑Planet (Sophia Antipolis), after five years as an apprentice software developer at Pellenc.',
  fr: '2004–2011 : ingénieur logiciel chez SICPA (Lausanne) et consultant chez M‑Planet (Sophia Antipolis), après cinq ans d’alternance comme développeur logiciel chez Pellenc.',
};

export const community: Localized = {
  en: '2006–2015: Java writer and moderator on Developpez.com.',
  fr: '2006–2015 : rédacteur et modérateur Java sur Developpez.com.',
};

export const education: Localized = {
  en: 'Engineering degree in computer science, 3IL Rodez (2009), through a work-study program.',
  fr: 'Diplôme d’ingénieur en informatique, 3IL Rodez (2009), en alternance.',
};

export const spokenLanguages: Localized = {
  en: 'French (native), English (professional working proficiency).',
  fr: 'Français (langue maternelle), anglais (courant professionnel).',
};

export const contactIntro: Localized = {
  en: 'The best way to reach me is a message on LinkedIn. My personal projects live on GitHub.',
  fr: 'Le plus simple pour me joindre est un message sur LinkedIn. Mes projets personnels sont sur GitHub.',
};

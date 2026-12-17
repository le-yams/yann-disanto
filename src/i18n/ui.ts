// Textes d'interface et liste des pages, dans chaque langue.
// Le contenu rédigé (profil, publications, projets) est dans src/data/, dans les deux langues.

export const languages = {
  en: 'English',
  fr: 'Français',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'en';

// Ordre du menu. Le slug est le même dans les deux langues : changer de langue revient à changer le préfixe
// (`/about/` ↔ `/fr/about/`). '' désigne l'accueil.
export const pages = ['', 'about', 'publications', 'projects', 'contact'] as const;

export type PageSlug = (typeof pages)[number];

const en = {
  'site.title': "Yann D'Isanto",
  'site.tagline': 'Senior Software Engineer',
  'nav.label': 'Main navigation',
  'nav.': 'Home',
  'nav.about': 'About',
  'nav.publications': 'Publications',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',
  'lang.label': 'Language',
  'skip': 'Skip to content',
  'home.prompt': '$ whoami',
  'home.now': 'now',
  'home.toAbout': 'Full background',
  'about.intro': 'Twenty years of software development, from industrial apprenticeships to SaaS platforms.',
  'about.experience': 'experience',
  'about.earlier': 'Earlier',
  'about.community': 'Community',
  'about.skills': 'skills',
  'about.education': 'Education',
  'about.languages': 'Languages',
  'about.present': 'present',
  'home.selected': 'selected work',
  'home.toProjects': 'All projects',
  'home.toPublications': 'Publications',
  'publications.intro': 'Technical writing, mostly about Java, from my years on Developpez.com.',
  'publications.articles': 'articles',
  'publications.blog': 'blog',
  'projects.intro': 'Open source contributions and personal projects.',
  'projects.openSource': 'open source',
  'projects.libraries': 'Libraries',
  'projects.applications': 'projects',
  'projects.archive': 'archive',
  'projects.github': 'Everything on GitHub',
  'meta.publications': "Articles by Yann D'Isanto on Developpez.com (2006–2012) and his blog archive.",
  'meta.projects': "Open source contributions (OpenFGA) and personal projects of Yann D'Isanto.",
  'links.label': 'Profiles',
  'meta.home': "Yann D'Isanto, senior software engineer in Occitanie, France: background, publications and projects.",
  'meta.about': "Background of Yann D'Isanto: Agicap, Orange, Orange Business Services, and earlier roles since 2004.",
  'meta.contact': "How to reach Yann D'Isanto: LinkedIn and GitHub.",
  'placeholder': 'Content coming soon.',
  'notFound.title': 'Page not found',
  'notFound.text': 'This page does not exist, or it moved when the site was redesigned. Here is everything the site contains.',
} as const;

export type UiKey = keyof typeof en;

// Record<UiKey, string> : le français ne peut ni oublier ni ajouter une clé.
const fr: Record<UiKey, string> = {
  'site.title': "Yann D'Isanto",
  'site.tagline': 'Ingénieur logiciel senior',
  'nav.label': 'Navigation principale',
  'nav.': 'Accueil',
  'nav.about': 'Parcours',
  'nav.publications': 'Publications',
  'nav.projects': 'Projets',
  'nav.contact': 'Contact',
  'lang.label': 'Langue',
  'skip': 'Aller au contenu',
  'home.prompt': '$ whoami',
  'home.now': 'aujourd’hui',
  'home.toAbout': 'Tout le parcours',
  'about.intro': 'Vingt ans de développement logiciel, de l’alternance dans l’industrie aux plateformes SaaS.',
  'about.experience': 'expérience',
  'about.earlier': 'Auparavant',
  'about.community': 'Communauté',
  'about.skills': 'compétences',
  'about.education': 'Formation',
  'about.languages': 'Langues',
  'about.present': 'aujourd’hui',
  'home.selected': 'sélection',
  'home.toProjects': 'Tous les projets',
  'home.toPublications': 'Publications',
  'publications.intro': 'Des écrits techniques, surtout sur Java, de mes années sur Developpez.com.',
  'publications.articles': 'articles',
  'publications.blog': 'blog',
  'projects.intro': 'Contributions open source et projets personnels.',
  'projects.openSource': 'open source',
  'projects.libraries': 'Bibliothèques',
  'projects.applications': 'projets',
  'projects.archive': 'archive',
  'projects.github': 'Tout sur GitHub',
  'meta.publications': "Articles de Yann D'Isanto sur Developpez.com (2006–2012) et archive de son blog.",
  'meta.projects': "Contributions open source (OpenFGA) et projets personnels de Yann D'Isanto.",
  'links.label': 'Profils',
  'meta.home': "Yann D'Isanto, ingénieur logiciel senior en Occitanie : parcours, publications et projets.",
  'meta.about': "Parcours de Yann D'Isanto : Agicap, Orange, Orange Business Services, et ses débuts depuis 2004.",
  'meta.contact': "Contacter Yann D'Isanto : LinkedIn et GitHub.",
  'placeholder': 'Contenu à venir.',
  'notFound.title': 'Page introuvable',
  'notFound.text': "Cette page n’existe pas, ou elle a changé d’adresse lors de la refonte du site. Voici tout ce que contient le site.",
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, fr };

export function toLocale(value: string | undefined): Locale {
  return value === 'fr' ? 'fr' : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return (key: UiKey): string => ui[locale][key];
}

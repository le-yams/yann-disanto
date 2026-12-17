// Textes d'interface et liste des pages, dans chaque langue.
// Le contenu rédigé (parcours, publications, projets) viendra en Markdown aux sessions 3 et 4.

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
  'placeholder': 'Content coming soon.',
  'notFound.title': 'Page not found',
  'notFound.back': 'Back to the home page',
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
  'placeholder': 'Contenu à venir.',
  'notFound.title': 'Page introuvable',
  'notFound.back': "Retour à l'accueil",
};

export const ui: Record<Locale, Record<UiKey, string>> = { en, fr };

export function toLocale(value: string | undefined): Locale {
  return value === 'fr' ? 'fr' : defaultLocale;
}

export function useTranslations(locale: Locale) {
  return (key: UiKey): string => ui[locale][key];
}

// Projets et contributions open source (session 4), dans les deux langues.
// Sources : GitHub (compte le-yams, pull requests fusionnées dans d'autres dépôts), README des projets, réponses de Yann.
// lotw est exclu (privé). Le plugin OpenFGA n'est plus maintenu par Yann : formulation au passé.
import type { Localized } from './profile';

export interface ProjectLink {
  label: Localized;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  summary: Localized;
  // Version courte, pour la sélection de l'accueil.
  short: Localized;
  tags: string[];
  links: ProjectLink[];
}

const codeLink = (url: string): ProjectLink => ({ label: { en: 'Code', fr: 'Code' }, url });
const siteLink = (url: string): ProjectLink => ({ label: { en: 'Website', fr: 'Site' }, url });

export const openSource: Project[] = [
  {
    id: 'openfga-intellij',
    name: 'OpenFGA plugin for JetBrains IDEs',
    summary: {
      en: 'I created openfga4intellij in 2023, an OpenFGA plugin for IntelliJ and the other JetBrains IDEs (syntax highlighting, store files, CLI integration), then donated it to the OpenFGA project in 2024. The official plugin, now maintained by the project, is built on that codebase.',
      fr: 'J’ai créé openfga4intellij en 2023, un plugin OpenFGA pour IntelliJ et les autres IDE JetBrains (coloration syntaxique, fichiers de store, intégration du CLI), puis je l’ai donné au projet OpenFGA en 2024. Le plugin officiel, désormais maintenu par le projet, est construit sur ce code.',
    },
    short: {
      en: 'Created in 2023, donated to OpenFGA in 2024: the official plugin is built on it.',
      fr: 'Créé en 2023, donné à OpenFGA en 2024 : le plugin officiel en est issu.',
    },
    tags: ['Java', 'IntelliJ Platform'],
    links: [codeLink('https://github.com/openfga/intellij-plugin')],
  },
  {
    id: 'openfga-contributions',
    name: 'OpenFGA',
    summary: {
      en: 'Thirteen merged pull requests across the OpenFGA ecosystem in 2023–2024: OAuth2 client credentials in the Go and Java SDKs, OAuth2 and CSV import in the CLI, issuer aliases in the server, the Java package of the modeling language, and the GitHub Actions that test and deploy authorization models.',
      fr: 'Treize pull requests fusionnées dans l’écosystème OpenFGA en 2023–2024 : OAuth2 « client credentials » dans les SDK Go et Java, OAuth2 et import CSV dans le CLI, alias d’émetteur dans le serveur, paquet Java du langage de modélisation, et GitHub Actions de test et de déploiement des modèles d’autorisation.',
    },
    short: {
      en: 'Thirteen merged pull requests: SDKs, CLI, server, GitHub Actions.',
      fr: 'Treize pull requests fusionnées : SDK, CLI, serveur, GitHub Actions.',
    },
    tags: ['Go', 'Java', 'TypeScript'],
    links: [codeLink('https://github.com/openfga')],
  },
];

export const libraries: Project[] = [
  {
    id: 'gomockhttp',
    name: 'gomockhttp',
    summary: {
      en: 'Go library for mocking HTTP APIs in tests.',
      fr: 'Bibliothèque Go pour simuler des API HTTP dans les tests.',
    },
    short: { en: 'Mocking HTTP APIs in Go tests.', fr: 'Simuler des API HTTP dans les tests Go.' },
    tags: ['Go'],
    links: [codeLink('https://github.com/le-yams/gomockhttp')],
  },
  {
    id: 'nfluent-json',
    name: 'NFluent.Json',
    summary: {
      en: 'NFluent assertions for System.Text.Json elements, with JSON path support.',
      fr: 'Assertions NFluent pour les éléments System.Text.Json, avec prise en charge de JSON path.',
    },
    short: { en: 'NFluent assertions for JSON in C#.', fr: 'Assertions NFluent pour le JSON en C#.' },
    tags: ['C#', '.NET'],
    links: [codeLink('https://github.com/le-yams/NFluent.Json')],
  },
];

export const applications: Project[] = [
  {
    id: 'recos-diet',
    name: 'Recos Diet',
    summary: {
      en: 'Nutrition recommendations for adult intensive care patients on artificial nutrition, built with the dietetics team of the intensive care unit at Toulouse University Hospital.',
      fr: 'Recommandations nutritionnelles pour le patient adulte de réanimation en nutrition artificielle, élaborées avec l’équipe diététique du service de réanimation du CHU de Toulouse.',
    },
    short: {
      en: 'Nutrition recommendations for intensive care, with Toulouse University Hospital.',
      fr: 'Recommandations nutritionnelles en réanimation, avec le CHU de Toulouse.',
    },
    tags: ['Angular', 'TypeScript'],
    links: [siteLink('https://recos-diet.yann-disanto.com/'), codeLink('https://github.com/recos-diet/recos-diet')],
  },
  {
    id: 'ultrastar-lyrics-editor',
    name: 'UltraStar Lyrics Editor',
    summary: {
      en: 'Web tool that syncs new lyrics with the timings of an existing UltraStar karaoke song file: write or translate the lyrics, and the editor aligns them with the original notes.',
      fr: 'Outil web qui synchronise de nouvelles paroles avec les timings d’un fichier de chanson UltraStar (karaoké) : on écrit ou traduit les paroles, l’éditeur les aligne sur les notes d’origine.',
    },
    short: {
      en: 'Syncs new lyrics with an UltraStar karaoke song.',
      fr: 'Synchronise de nouvelles paroles sur une chanson de karaoké UltraStar.',
    },
    tags: ['JavaScript', 'Vite'],
    links: [
      siteLink('https://ultrastar.yann-disanto.com/'),
      codeLink('https://github.com/le-yams/ultrastar-lyrics-editor'),
    ],
  },
];

// Anciens projets, en une ligne (choix de Yann).
export const archive: Localized = {
  en: 'Earlier (2008–2017): NetBeans plugins, including NBMongo, a MongoDB client, and Java libraries.',
  fr: 'Auparavant (2008–2017) : plugins NetBeans, dont NBMongo, un client MongoDB, et bibliothèques Java.',
};

// Sélection de l'accueil, dans l'ordre d'affichage.
export const featured: Project[] = [openSource[0]!, applications[0]!, applications[1]!];

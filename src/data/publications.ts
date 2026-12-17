// Publications : articles parus sur Developpez.com (en français) et archive du blog Blogger (décision 4 : lien, sans import).
// Années relevées sur chaque article le 2026-12-17 ; liens HTTPS vérifiés le même jour.
import type { Localized } from './profile';

export interface Article {
  title: string;
  url: string;
  year: number;
}

// Du plus récent au plus ancien. Titres d'origine, en français.
export const articles: Article[] = [
  {
    title: 'Simplifier l’écriture des listeners Java avec EventHandler',
    url: 'https://ydisanto.developpez.com/tutoriels/java/eventhandler/',
    year: 2012,
  },
  {
    title: 'Développer des services en Java',
    url: 'https://ydisanto.developpez.com/tutoriels/java/services/',
    year: 2011,
  },
  {
    title: 'Introduction au SDK Android',
    url: 'https://ydisanto.developpez.com/tutoriels/android/debuter/',
    year: 2008,
  },
  {
    title: 'Reportage sur JavaOne 2008',
    url: 'https://ydisanto.developpez.com/reportages/java/javaone2008/',
    year: 2008,
  },
  {
    title: 'La sérialisation XML en Java',
    url: 'https://ydisanto.developpez.com/tutoriels/j2se/serialisation/partie2/',
    year: 2007,
  },
  {
    title: 'Les bonnes pratiques pour exécuter une application externe en Java',
    url: 'https://ydisanto.developpez.com/tutoriels/java/runtime-exec/',
    year: 2006,
  },
  {
    title: 'Les bonnes pratiques pour cloner les objets en Java',
    url: 'https://ydisanto.developpez.com/tutoriels/java/cloneable/',
    year: 2006,
  },
  {
    title: 'La sérialisation binaire en Java',
    url: 'https://ydisanto.developpez.com/tutoriels/java/serialisation-binaire/',
    year: 2006,
  },
];

export const articlesIntro: Localized = {
  en: 'Articles published on Developpez.com between 2006 and 2012, in French, when I was a Java writer and moderator there.',
  fr: 'Articles publiés sur Developpez.com entre 2006 et 2012, à l’époque où j’y étais rédacteur et modérateur Java.',
};

export const blog = {
  url: 'https://yann-disanto.blogspot.com/',
  title: { en: 'Blog archive (2012–2014)', fr: 'Archive du blog (2012–2014)' } satisfies Localized,
  summary: {
    en: 'Ten posts in French: NetBeans plugins (NBMongo, NBPlay), Java, Devoxx France.',
    fr: 'Dix billets : plugins NetBeans (NBMongo, NBPlay), Java, Devoxx France.',
  } satisfies Localized,
};

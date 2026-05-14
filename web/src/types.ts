export type NavLink = { label: string; href: string };

export type Meta = { title: string; description: string };

export type Hero = {
  name: string;
  pills: string[];
  subtitle: string;
  body: string[];
  portrait: string;
  banner: string;
  bannerAlt: string;
  bannerCaptionLeft: string;
  bannerCaptionRight: string;
  currently: string[];
  pastLives: string;
  languages: string;
};

export type Role = {
  year: string;
  co: string;
  role: string;
  where: string;
  notes: string[];
  stack: string[];
};

export type Project = {
  id: string;
  title: string;
  where: string;
  year: string;
  blurb: string;
  tags: string[];
  mark: string;
};

export type ReadingSaved = { t: string; k: string };

export type ReadingItem = {
  name: string;
  host: string;
  url: string;
  why: string;
  visit: string;
  saved: ReadingSaved[];
};

export type Publication = { title: string; venue: string; year: number };

export type Note = { t: string; k: string };

export type Musing = {
  title: string;
  blurb: string;
  status: string;
  readMin: number;
  tags: string[];
  url: string;
};

export type Contact = {
  intro: string;
  email: string;
  linkedin: string;
  location: string;
  timezone: string;
  footerLeft: string;
  footerRight: string;
};

export type Site = {
  meta: Meta;
  hero: Hero;
  roles: Role[];
  projects: Project[];
  reading: ReadingItem[];
  publications: Publication[];
  notes: Note[];
  musings: Musing[];
  contact: Contact;
  links?: NavLink[];
};

export type ArticleSummary = {
  title: string;
  slug: string;
  date?: string;
  excerpt?: string;
  draft: boolean;
};

export type ArticleDetail = ArticleSummary & {
  format: string;
  body: string;
};

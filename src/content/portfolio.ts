import landing from './landing.json';

export type Section = {
  title: string;
  summary: string;
  entries: { title: string; description: string; symbol?: string }[];
};

const sections = import.meta.glob<Section>(
  ['./*.json', '!./landing.json'],
  { eager: true, import: 'default' },
);

export const folders = landing.portfolio.folders.map((folder) => {
  const section = sections[`./${folder.slug}.json`];

  if (!section) {
    throw new Error(`Missing portfolio content for ${folder.slug}.`);
  }

  return { ...folder, section };
});

export const sitePath = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

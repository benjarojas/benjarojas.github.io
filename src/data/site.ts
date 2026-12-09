// All site content lives here. Replace every [bracketed] value with your own.

export const site = {
  name: 'Benjamin Rojas',
  title: 'Benjamin Rojas - Engineer',
  description: 'Computer Engineer based in Chile .',
  email: 'you@example.com',
  edition: '2026',
  intro: '[Designer and developer] based in [city]. I build interfaces that are fast, clear and a little bit unexpected.',
  pitch: 'Design that starts with the problem, and code that ships it — [replace with your own one-line pitch].',
};

export const services = [
  {
    title: 'Design',
    body: '[How you approach interface design: research, wireframes, visual systems.]',
    items: ['UI design', 'Wireframing', 'Design systems', 'Prototyping'],
  },
  {
    title: 'Development',
    body: '[How you build: the stack you like, accessibility, performance.]',
    items: ['Front-end', 'Astro / React', 'Accessibility', 'Motion'],
  },
  {
    title: '[Third skill]',
    body: '[Something that makes you different: research, 3D, writing, teaching…]',
    items: ['[item]', '[item]', '[item]'],
  },
];

export const featured = {
  name: '[Project name]',
  year: '[year]',
  summary: "[What the project was, what you did, and the one result you're proudest of.]",
  href: '#work',
  // Put a screenshot in /public and set e.g. image: '/featured.jpg'
  image: '',
  facts: [
    { label: 'Role', value: '[design + dev]' },
    { label: 'Stack', value: '[Astro, TS]' },
    { label: 'Timeline', value: '[8 weeks]' },
  ],
  stats: [
    { label: 'Projects shipped', value: '[00]' },
    { label: 'Years designing', value: '[0]' },
    { label: 'Commits this year', value: '[000]' },
    { label: '[A real number about you]', value: '[00]' },
  ],
};

export const projects = [
  { name: '[Project name]', kind: '[web app]', href: '#work' },
  { name: '[Project name]', kind: '[branding + site]', href: '#work' },
  { name: '[Project name]', kind: '[university]', href: '#work' },
  { name: '[Experiment]', kind: '[side project]', href: '#work' },
];

export const links = [
  { label: 'GitHub', href: 'https://github.com/benjarojas' },
  { label: 'LinkedIn', href: '#' },
  { label: 'CV (pdf)', href: '#' },
];

// Public details shown across the site. Edit this file to make the site yours.
export const SITE = {
  name: 'anotherlibrary',
  tagline: 'Open source components for websites, apps and software',
  description: 'Thousands of responsive UI designs and a website generator. Copy code for HTML, React, Next.js, Svelte, PHP, Rust and Web Components. Free and MIT.',
  license: 'MIT',
  // Public address of the deployed site (no trailing slash). It feeds canonical links, the sitemap, social cards, llms.txt, the OpenAPI file
  // and the default address of the CLI and the SDK. To use another domain run:  npm run domain -- https://your-domain.com
  url: 'https://library.adongo.me',
  locale: 'en_US',
  links: {
    portfolio: { label: 'adongo.me', href: 'https://adongo.me' },
    x: { label: '@adongoabc', href: 'https://x.com/adongoabc' },
    github: { label: 'adong-o', href: 'https://github.com/adong-o' },
    email: { label: 'adongoabc@proton.me', href: 'mailto:adongoabc@proton.me' },
  },
  // The repository (Contribute page, generated READMEs, package.json). Create it under this name, or change it here.
  repo: 'https://github.com/adong-o/anotherlibrary',
  // The npm package name. `npx anotherlibrary` works once it is published (see docs/DEPLOY.md).
  npm: 'anotherlibrary',
  xHandle: '@adongoabc',
};

/** The address of the hosted HTTP API and static JSON, used by the CLI and the SDK when you ask for the hosted copy. */
export const API_URL = `${SITE.url.replace(/\/+$/, '')}/api/v1`;

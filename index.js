// Shared Starlight plugin: everything that is the same across topics lives here.
// Usage: starlight({ title: '...', plugins: [lessons({ repo: 'https://github.com/user/repo', it: false })] })
// English is the root locale (no URL prefix), so enabling Italian later never changes existing URLs.
export default function lessons({ repo, it = false } = {}) {
  return {
    name: 'lessons-theme',
    hooks: {
      'config:setup'({ updateConfig, config }) {
        updateConfig({
          customCss: [...(config.customCss ?? []), 'lessons-theme/styles.css'],
          locales: {
            root: { label: 'English', lang: 'en' },
            ...(it && { it: { label: 'Italiano', lang: 'it' } }),
          },
          lastUpdated: true,
          ...(repo && {
            editLink: { baseUrl: `${repo}/edit/main/` },
            social: [...(config.social ?? []), { icon: 'github', label: 'GitHub', href: repo }],
          }),
        });
      },
    },
  };
}

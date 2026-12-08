import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi';

export default defineConfig({
  site: 'https://helmstudio.in',
  redirects: { '/studio/admin': '/studio/settings/', '/studio/hub': '/studio/settings/', '/studio/system': '/studio/settings/' },
  integrations: [
    starlight({
      title: 'helmstudio',
      description: 'A self-hosted studio that makes images, video and sound with open models on your own Macs and NVIDIA machines.',
      logo: { dark: './src/assets/logo-dark.svg', light: './src/assets/logo-light.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://helmstudio.in/screens/assistant-create.jpg' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: "helmstudio's Create screen with the Assistant beside it" } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/janishar/helmstudio' }],
      editLink: { baseUrl: 'https://github.com/janishar/helmstudio-docs/edit/main/' },
      components: { Banner: './src/components/Banner.astro' },
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/bricolage-grotesque',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/theme.css',
      ],
      plugins: [
        starlightLinksValidator({ exclude: ['/reference/http/', '/reference/http/**/*', '/assistant/', '/magic/', '/code-shots/', '/tour/'] }),
        starlightOpenAPI([
          {
            base: 'reference/http',
            schema: './openapi/openapi.yaml',
            sidebar: { label: 'HTTP API reference', operations: { labels: 'path', badges: true } },
          },
        ]),
      ],
      sidebar: [
        { label: 'Assistant', link: '/assistant/' },
        { label: 'Magic', link: '/magic/' },
        { label: 'Code shots', link: '/code-shots/' },
        { label: 'Tour', link: '/tour/' },
        { label: 'Get started', items: [{ autogenerate: { directory: 'start' } }] },
        { label: 'Studio', items: [{ autogenerate: { directory: 'studio' } }] },
        { label: 'Models', items: [{ autogenerate: { directory: 'models' } }] },
        { label: 'Agents and MCP', items: [{ autogenerate: { directory: 'mcp' } }] },
        { label: 'Plugins', items: [{ autogenerate: { directory: 'plugins' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }, ...openAPISidebarGroups] },
        { label: 'Help', items: [{ autogenerate: { directory: 'help' } }] },
      ],
    }),
  ],
});

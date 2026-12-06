import {
  siVuedotjs,
  siVuetify,
  siReact,
  siTailwindcss,
  siBootstrap,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siPython,
  siSupabase,
  siSqlite,
  siPhp,
  siGit,
  siGithub,
  siVercel,
  siFigma,
  siJira,
  siLucid,
  siShopify,
  siCanva,
  siGoogleanalytics,
} from 'simple-icons';

const VS_CODE_PATH =
  'M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z';

const PATHS = {
  'Vue.js': siVuedotjs.path,
  Vuetify: siVuetify.path,
  React: siReact.path,
  'Tailwind CSS': siTailwindcss.path,
  Bootstrap: siBootstrap.path,
  TypeScript: siTypescript.path,
  JavaScript: siJavascript.path,
  HTML: siHtml5.path,
  CSS: siCss.path,
  Python: siPython.path,
  Supabase: siSupabase.path,
  SQL: siSqlite.path,
  PHP: siPhp.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  'VS Code': VS_CODE_PATH,
  Vercel: siVercel.path,
  Figma: siFigma.path,
  Jira: siJira.path,
  Lucidchart: siLucid.path,
  Shopify: siShopify.path,
  Funnelish: 'M3.5 4.5h17l-6.6 7.4v5.6l-3.8-2v-3.6L3.5 4.5Z',
  WeTracked: null,
  Canva: siCanva.path,
  'Google Analytics': siGoogleanalytics.path,
};

const THIN_ICONS = new Set(['React', 'Figma', 'VS Code', 'WeTracked', 'Lucidchart']);

export default function TechIcon({ name }) {
  const path = PATHS[name];
  const restOpacity = THIN_ICONS.has(name) ? 'opacity-65' : 'opacity-40';
  if (name === 'WeTracked') {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`h-[15px] w-[15px] shrink-0 ${restOpacity} transition-opacity duration-200 group-hover:opacity-100`}
        fill="currentColor"
      >
        <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="1.4" />
      </svg>
    );
  }
  if (!path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`h-[15px] w-[15px] shrink-0 ${restOpacity} transition-opacity duration-200 group-hover:opacity-100`}
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  );
}

/* How Vercel builds and serves the site: vercel.json's settings, as code that
   runs at the start of each build, so a setting can depend on the deployment.
   (Vercel reads this or a vercel.json, never both.)

   The same for production and staging: the Astro build, clean URLs (Vercel
   serves dist/page.html at /page and redirects /page.html there) and the
   redirects from the hand-written site's old addresses. Production is `main`
   (VERCEL_ENV "production"); every other deployment, staging included, is
   "preview". */
import type { VercelConfig } from '@vercel/config/v1';

const staging = process.env.VERCEL_ENV === 'preview';

export const config: VercelConfig = {
  framework: 'astro',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  // Production is never skipped: it is static, so a live publish reaches it
  // only through the rebuild its deploy hook asks for, a build of a commit
  // that hasn't changed. (From 10 to 25 Oct 2026 the rule below applied to
  // production too, skipped those rebuilds, and live publishes never reached
  // the site.) Staging renders every request from Sanity, so content needs
  // no build there, and commits that change nothing it is built from (only
  // the Studio, GitHub's workflows or these notes; a CMS release records its
  // version on both branches) don't rebuild it: the Hobby plan allows few
  // deployments a day. Exit 0 skips the build; anything else builds,
  // including when the last deployed commit can't be compared: Vercel clones
  // only the latest commits, and git then answers 128, which Vercel takes as
  // a failed deployment unless it is made a 1 (7 to 30 Dec 2026, when every
  // staging deployment failed for it).
  ignoreCommand:
    'if [ "$VERCEL_ENV" = "production" ]; then exit 1; fi; git diff --quiet "${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}" HEAD -- . ":(exclude)studio" ":(exclude).github" ":(exclude).claude" ":(exclude)CLAUDE.md" ":(exclude)README.md" || exit 1',
  cleanUrls: true,
  trailingSlash: false,
  redirects: [
    { source: '/project-:slug(.*)', destination: '/projects/:slug', permanent: true },
    { source: '/projects', destination: '/architecture', permanent: false },
  ],
  headers: [
    // The build stamp (astro.config.mjs): read by the Studio, on another
    // origin, and never from a cache, so it always says when the site was
    // last built
    {
      source: '/build.json',
      headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' },
        { key: 'Cache-Control', value: 'no-store' },
      ],
    },
    // Staging is never indexed. Every response says so, files and images too,
    // on any domain (Vercel's own preview header is missing on a custom one).
    // The rendered pages say it again themselves (src/middleware.ts).
    ...(staging ? [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : []),
  ],
};

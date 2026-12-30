import {BasketIcon} from '@sanity/icons/Basket'
import {ProjectsIcon} from '@sanity/icons/Projects'
import {UsersIcon} from '@sanity/icons/Users'
import {defineLocations} from 'sanity/presentation'
import {vercelProtectionBypassTool} from '@sanity/vercel-protection-bypass'
import type {CmsProjectConfig} from '@stasiosdesign/sanity-cms'
import {StudioIcon} from './components/StudioIcon'
import {FORMS} from './forms'
import {schemaTypes} from './schemaTypes'
import {PAGES} from './schemaTypes/pages'

/* Everything the CMS package (@stasiosdesign/sanity-cms) needs to know about the Tomrow Studios
   website: its Sanity project, its brand, its two sites, its content model,
   and how the Studio's Visual editor and publishing reach it. The foundation
   builds the Studio from this (sanity.config.ts); nothing in the package knows about
   this site otherwise. */

// The site the Visual editor (Sanity's Presentation tool) shows, never
// production: staging from the hosted Studio (.env.production beside this
// file), your own dev server from `npm run studio` (.env.development). It
// opens the site through its draft-mode route with a short-lived secret, so
// the site renders drafts on the server (src/sanity/draft-mode/), and the
// click-to-edit layer keeps them live as they are typed
// (src/sanity/live-preview.ts). The same address the publishing control
// sends its actions to (src/sanity/publish/). See the README, "Addresses".
const PREVIEW_ORIGIN = process.env.SANITY_STUDIO_PREVIEW_ORIGIN ?? ''

// The live site: the publishing menu's links and the build stamp it watches
// (/build.json, written by every production build, astro.config.mjs)
const LIVE_ORIGIN = process.env.SANITY_STUDIO_PRODUCTION_ORIGIN ?? ''

export const project: CmsProjectConfig = {
  projectId: '5cwu7mnl',
  // The dataset the Studio edits. The live site reads `production`, which
  // only Publish Live writes to (src/sanity/publish/).
  dataset: 'staging',

  brand: {
    title: 'Tomrow Studios',
    // The website's favicon, wherever Sanity shows the Studio's icon
    icon: StudioIcon,
    // The website's Adobe Fonts kit, the one src/layouts/BaseLayout.astro loads
    font: {family: '"inter-tight-variable", sans-serif', stylesheet: 'https://use.typekit.net/nqu1vih.css'},
    // The site's one red (--cta-accent-color in src/styles/style.css)
    accent: {base: '#dd341d', hover: '#e45442', pressed: '#c22e1a'},
  },

  sites: {preview: PREVIEW_ORIGIN, live: LIVE_ORIGIN},

  // Site Review's folders, oldest first, each a frozen copy on a branch of
  // its own (README, "Site Review rounds"), at the address Vercel gives that
  // branch. Final Design V1 (`review/final-design-v1`) is a review round; it
  // keeps the ID every Studio's first version has, so the comments made on
  // staging stay with it. (Design V1, `review/design-v1`, is kept on its
  // branch and address but isn't listed here.)
  review: {
    versions: [
      {
        id: 'final-design',
        title: 'Final Design V1',
        url: 'https://tomrowstudios-final-design-v1.vercel.app',
        branch: 'review/final-design-v1',
      },
    ],
  },

  publishing: {
    // The route is src/sanity/publish/ (the default /api/publish), on the
    // datasets staging and production (the defaults). A live publish that
    // doesn't rebuild the site points to the deploy webhook in the README.
    rebuildHelp: 'check the Sanity webhook (README)',
  },

  // The forms Tomrow Studios fills in, in Collaboration (forms/, one file each, 30 Dec
  // 2026): the project's Google Forms, moved here with their answers. No
  // `notify`: submitting one emails nobody; the Studio says so instead.
  clientForms: {
    forms: FORMS,
    // Who asks the questions and reads everyone's answers: Stas. Anyone else
    // sees only what they filled in themselves.
    team: ['pngz4E2Ui'],
  },

  schema: {
    types: schemaTypes,
    // Clients are edited from the Home page's logo wall, never made from the menu
    hiddenFromNew: ['client'],
  },

  // The static pages (schemaTypes/pages): in the site's navigation order
  pages: PAGES,

  // The Page editor's list: its order (the site's navigation's), its names,
  // and each page's card on the overview. The Architecture page is here; the
  // projects on it are not.
  pageEditor: [
    {type: 'homePage', title: 'Home', description: 'The hero, client logos, slider and galleries.'},
    {type: 'partnersPage', title: 'Partners', description: 'The clients, services, results and enquiry.'},
    {type: 'influencePage', title: 'Influence', description: 'Reach figures, approach, origins and the book.'},
    {type: 'shopPage', title: 'Shop', description: 'The opening, catalogue, testimonials and FAQ.'},
    {type: 'architecturePage', title: 'Architectural', description: 'The header above the projects.'},
    {type: 'privacyPage', title: 'Privacy policy', description: 'The privacy policy: its heading and text.'},
    {type: 'termsPage', title: 'Terms of use', description: 'The terms of use: their heading and text.'},
  ],

  // The CMS collections, in the sidebar's order. Clients are edited from the
  // Home page's logo wall and have no collection.
  collections: [
    {
      type: 'project',
      title: 'Projects',
      singular: 'project',
      nameField: 'title',
      orderField: 'sortOrder',
      icon: ProjectsIcon,
      description: 'The architecture projects and their pages.',
      listedOn: 'architecturePage',
    },
    {
      type: 'shopItem',
      title: 'Shop',
      singular: 'item',
      nameField: 'title',
      orderField: 'sortOrder',
      icon: BasketIcon,
      description: 'The products, each with its own shop page.',
      listedOn: 'shopPage',
    },
    {
      type: 'partner',
      title: 'Partners',
      singular: 'partner',
      nameField: 'name',
      orderField: 'sortOrder',
      icon: UsersIcon,
      description: 'Partner case studies and their archive.',
      listedOn: 'partnersPage',
    },
  ],

  // The page each kind of CMS item shows on (a client shows in the home
  // page's logo wall)
  documentRoute(doc) {
    const slug = doc.slug?.current
    if (doc._type === 'project') return slug ? `/projects/${slug}` : null
    if (doc._type === 'shopItem') return slug ? `/${slug}` : null
    if (doc._type === 'partner') return '/partner'
    if (doc._type === 'client') return '/'
    return null
  },

  visualEditor: {
    // A project's and a shop item's own pages open the item beside the preview
    mainDocuments: [
      {route: '/projects/:slug', filter: `_type == "project" && slug.current == $slug`},
      {route: '/:slug', filter: `_type == "shopItem" && slug.current == $slug`},
    ],
    locations: {
      project: defineLocations({
        select: {title: 'title', slug: 'slug.current'},
        resolve: (doc) => ({
          locations: [
            {title: doc?.title || 'Untitled', href: `/projects/${doc?.slug}`},
            {title: 'Architecture', href: '/architecture'},
          ],
        }),
      }),
      shopItem: defineLocations({
        select: {title: 'title', slug: 'slug.current'},
        resolve: (doc) => ({
          locations: [
            {title: doc?.title || 'Untitled', href: `/${doc?.slug}`},
            {title: 'Shop', href: '/shop'},
          ],
        }),
      }),
      partner: defineLocations({locations: [{title: 'Partners', href: '/partner'}, {title: 'Partners archive', href: '/partners-archive'}]}),
      client: defineLocations({locations: [{title: 'Home (logo wall)', href: '/'}]}),
    },
  },

  // Image guidance (the CMS 1.22): where each image field's picture shows
  // on the site, measured from its CSS (2026-11-30): its widest box on a
  // tablet or desktop (up to a 1920px window) and on a 390px phone, in CSS
  // pixels, so the field recommends the size its spot needs and warns
  // about one far larger or too small. The fields no page draws yet (the
  // home page's slider, recognition and influence photos, its get-in-touch
  // portrait, the Influence hero) are left out: the Studio judges them by
  // their names until they show.
  images: {
    fields: {
      // the logos: the home logo wall and the Explore cards' orbit, the partner cards (white artwork, fitted in its box)
      'client.logo': {kind: 'logo', width: 250, phone: 99, height: 105},
      'partner.logo': {kind: 'logo', width: 232, phone: 77, height: 94},
      // Partners: the portrait in the statement's first column
      'partnersPage.statement.image': {kind: 'portrait', width: 395, phone: 250},
      // a partner: the archive's card (3:4), the case study's wide picture and its gallery
      'partner.coverImage': {kind: 'card', width: 395, phone: 124, aspect: 3 / 4},
      'partner.caseStudy.image': {kind: 'photo', width: 868, phone: 307},
      'partner.caseStudy.gallery[]': {kind: 'photo', width: 868, phone: 307},
      // a project: its cover (the Architecture slider, its hero band, the next project's full screen), its full-width plates and galleries
      'project.coverImage': {kind: 'full', width: 1920, phone: 390},
      'project.content[]': {kind: 'full', width: 1920, phone: 390},
      'project.content[].images[]': {kind: 'photo', width: 850, phone: 299},
      // the shop: a product's card (4:3), its header, its two wide photos and its map
      'shopItem.card.image': {kind: 'card', width: 345, phone: 257, aspect: 4 / 3},
      'shopItem.header.image': {kind: 'full', width: 1920, phone: 390},
      'shopItem.overview.image': {kind: 'wide', width: 1760, phone: 299, aspect: 1280 / 738},
      'shopItem.whatYouGet.image': {kind: 'wide', width: 1760, phone: 299, aspect: 1280 / 738},
      'shopItem.atlas.image': {kind: 'full', width: 1920, phone: 390, aspect: 3542 / 1996},
      // the home page: the Partners card's photo and the Shop & Courses fan (each where the cards fall back to them)
      'homePage.partners.images[]': {kind: 'photo', width: 454, phone: 299},
      'homePage.courses.images[]': {kind: 'card', width: 454, phone: 299},
      // the parked home hero (/parked): the dial's round photo (hidden on a phone) and the full-screen background
      'homePage.hero.slides[].photo': {kind: 'thumbnail', width: 170, phone: 0, aspect: 1},
      'homePage.hero.slides[].background': {kind: 'full', width: 1920, phone: 390},
    },
  },

  plugins: [
    // Staging sits behind Vercel Authentication. This tool stores Vercel's
    // "Protection Bypass for Automation" secret in the dataset (a private
    // document); the visual editor and the publishing route then add it to
    // the staging URLs they open. Hidden from the top bar, reached by its URL
    // alone: /vercel-protection-bypass.
    vercelProtectionBypassTool(),
  ],
}

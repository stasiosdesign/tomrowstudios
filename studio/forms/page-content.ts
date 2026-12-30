import type {ClientForm, FormImage} from '@stasiosdesign/sanity-cms'

/* The Google Form “Page Content / Info Form” (June 2026), its words and their order as they
   were there; what was answered in it came across too (30 December 2026). */

const IMG_SITEMAP: FormImage = {
  src: '/static/forms/sitemap.webp',
  alt: 'The site map: Homepage, then Influence, Partners (with its side panel and archive), Shop (with its product page) and Architecture (with its project page)',
  width: 2118,
  height: 1197,
}
const IMG_COURSES_EXAMPLE: FormImage = {
  src: '/static/forms/courses-example.webp',
  alt: 'A course sold in a pop-up basket over its page',
  width: 1089,
  height: 592,
}
const IMG_PACKS_EXAMPLE: FormImage = {
  src: '/static/forms/packs-example.webp',
  alt: 'An example shop of downloadable packs, each a card with a price and a Download button',
  width: 1089,
  height: 599,
}

export const pageContent: ClientForm = {
  id: 'page-content',
  title: 'Page Content / Info Form',
  intro: [
    'Hi Tom, we’ve now agreed on the final sitemap. This form will be structured page by page, walking through each one and asking for the content and information I need. It will help me finalise the wireframes so we know exactly what to include on each page before moving into the final designs.',
    'At the top of each section, I’ll explain the core function of that page to give you some context.',
    'Thank you.',
    '',
    'Drive File',
    'Through this form, I will link to folders within this Drive file for you to add to. Here is the overall Drive file.',
    '[Drive](https://drive.google.com/drive/folders/1rhCegRAJGJxbcNqJIHLGabvPs-sZaiP4?usp=sharing)',
  ].join('\n'),
  linkOnly: true,
  sections: [
    {questions: [], notes: [{title: 'Sitemap', image: IMG_SITEMAP}]},
    {
      title: 'General website questions',
      text: 'General Info/Questions for the site',
      questions: [],
      notes: [
        {
          title: 'General Visual Assets',
          text: [
            'If you have any additional visual assets, please upload them to the appropriate folder here.',
            '[Visual Assets Folder](https://drive.google.com/drive/folders/1x2NNSCrqW_0JyfUcvh7t_xm8NJoBvZSr?usp=drive_link)',
          ].join('\n'),
        },
        {
          title: 'Case studies',
          text: [
            'Please complete one case study form for each relevant project we can reference on the website.',
            '',
            '[Case Studies form](/form/partners-case-study)',
          ].join('\n'),
        },
        {
          title: 'Architectural Projects',
          text: [
            'Please complete a form for each architectural project we plan to feature on the website.',
            '',
            '[Architectural Projects form](/form/architectural-project)',
          ].join('\n'),
        },
        {
          title: 'Videos',
          text: [
            'The site will include videos across multiple pages, so we’ll need a video hosting service. Webflow doesn’t host or stream full videos. We’ll use Bunny.net for hosting and link it to Webflow. The cost is very low, and for a site like yours it’s unlikely to exceed £4 per month based on plays.',
            '',
            'For case studies, it would help to keep things organised in Bunny. In the Stream section, you can create a separate Video Library for each firm or case study, then upload the relevant videos into each one.',
            '',
            'Bunny setup steps',
            '1. Go to [bunny.net](https://bunny.net/) and sign up for the 14-day free trial.',
            '2. Once created, either connect a card or add a balance.',
            '3. In Bunny, go to the Stream section and upload all website videos.',
            '4. Add me as a user on the Bunny account (ask me for the address)',
          ].join('\n'),
        },
      ],
    },
    {
      title: 'Home Page',
      text: [
        'The main entry point. Introduces tomrowstudios and directs visitors into the key areas of the website.',
        '',
        'Purpose of the Page',
        '• Clarify what tomrowstudios is',
        '• Build credibility quickly',
        '• Route users into the right journey',
        '• Make the brand feel coherent',
      ].join('\n'),
      questions: [
        {
          id: 'one-sentence',
          kind: 'long',
          label: 'How would you describe tomrowstudios in one sentence?',
          help: 'This will likely become the core positioning statement on the homepage.',
        },
        {
          id: 'credibility',
          kind: 'long',
          label: 'What are the strongest credibility markers we can show?',
          help: [
            'List anything that builds trust quickly EG',
            '',
            'Audience size',
            '',
            'Email subscribers',
            '',
            'Course sales',
            '',
            'Book sales',
            '',
            'Talks',
            '',
            'Events',
            '',
            'Publications',
            '',
            'Awards',
            '',
            'Partnerships .',
          ].join('\n'),
        },
        {
          id: 'logos',
          kind: 'long',
          label: 'Which organisations, brands, or publications can we feature?',
          help: 'List any logos we can confidently display on the homepage.',
        },
        {
          id: 'key-partnerships',
          kind: 'long',
          label: 'What are the 3-5 most important partnerships to feature?',
          help: 'These should be the strongest examples that represent the type of work you want more of.',
        },
        {
          id: 'how-parts-relate',
          kind: 'long',
          label:
            'How would you describe the relationship between Influence, Partners, Shop, and Architecture?',
          help: 'A few sentences is enough.',
        },
      ],
      notes: [{title: 'Sitemap', image: IMG_SITEMAP}],
    },
    {
      title: 'Influence Page',
      text: [
        'Explains Tom’s story, audience, content, book, talks and architectural influence.',
        '',
        'Purpose of the Page',
        '• Build Credibility',
        '• Reframe Tom from content creator to architectural voice',
        '• Establish Authority',
        '• Make the wider website make sense',
        '• Build trust before selling anything',
        '• Turn scattered achievements into one coherent story',
      ].join('\n'),
      questions: [
        {
          id: 'influence-one-sentence',
          kind: 'long',
          label: 'How would you describe Architectural Influence in one sentence?',
          help: 'This should be in your own words. It will help shape the main positioning statement on the page.',
        },
        {
          id: 'influence-key-ideas',
          kind: 'long',
          label: 'What are the key ideas behind Architectural Influence?',
          help: 'List 3-5 ideas, beliefs or principles that explain what the phrase means in practice.',
        },
        {
          id: 'book-role',
          kind: 'long',
          label: 'What role should the book play on this page?',
          help: 'Should it be a small credibility marker, a featured part of the positioning section, or a key part of the page narrative?',
        },
        {
          id: 'audience-metrics',
          kind: 'long',
          label: 'What audience metrics can we show?',
          help: 'Followers, subscribers, newsletter size, views, course students, book sales, or any other numbers that help show scale.',
        },
        {
          id: 'featured-talks',
          kind: 'long',
          label: 'What talks, events or presentations should be featured?',
          help: 'List the strongest or most recognisable public appearances.',
        },
        {
          id: 'journey-timeline',
          kind: 'long',
          label: 'Can you create a timeline of your journey?',
          help: 'Please list the key years and milestones, from architecture school through to content, audience growth, book, courses, talks, events and partnerships.',
        },
        {
          id: 'turning-points',
          kind: 'long',
          label: 'What were the biggest turning points?',
          help: 'Moments that changed the scale, credibility or direction of tomrowStudios.',
        },
        {
          id: 'book-link',
          kind: 'long',
          label: 'What is the primary link we should use for the book?',
          help: 'Please provide the main URL you would like visitors to use when purchasing the book.',
        },
      ],
      notes: [{title: 'Sitemap', image: IMG_SITEMAP}],
    },
    {
      title: 'Partners Page',
      text: [
        'The Influence page explains the philosophy behind Tomrowstudios.',
        '',
        'Purpose of the Page',
        '• Sell the commercial value of Tom’s influence',
        '• Show proof of real partnership work',
        '• Explain ways to work with Tom',
        '• Build trust for B2B enquiries',
        '• Create a clear enquiry route',
      ].join('\n'),
      questions: [
        {
          id: 'partnership-categories',
          kind: 'text',
          label: 'How would you categorise your partnership work?',
          help: 'For example: social media services, content partnerships, speaking engagements, workshops, presentations, articles, consulting, sponsorships, events, and educational collaborations. Add, remove, or rename categories as needed.',
        },
        {
          id: 'social-media-services',
          kind: 'text',
          label: 'What social media services do you offer to firms or brands?',
          help: 'List the specific things companies can come to you for, such as content strategy, campaign ideas, sponsored content, consulting, audits, workshops, or ongoing support.',
        },
        {
          id: 'why-companies-come',
          kind: 'text',
          label: 'Why do companies typically come to you?',
          help: 'What problem are they usually trying to solve when they reach out?',
        },
        {
          id: 'how-you-help',
          kind: 'text',
          label: 'How do you help companies achieve those goals?',
          help: 'Describe the process, deliverables, or outcomes you typically provide.',
        },
        {
          id: 'partnering-value',
          kind: 'text',
          label: 'How would you describe the value of partnering with you?',
          help: 'In your own words, what do organisations actually gain from working with you?',
        },
        {
          id: 'what-makes-you-different',
          kind: 'text',
          label:
            'What makes you different from other creators, consultants, or speakers in the architecture industry?',
          help: 'What is the unique combination of skills, audience, experience, or perspective that organisations are buying into?',
        },
        {
          id: 'talks-and-events',
          kind: 'text',
          label: 'What talks, presentations, and events should be featured?',
          help: 'Include event name, year, organiser, topic, audience size if known, and available imagery or recordings.',
        },
      ],
      notes: [
        {title: 'Sitemap', image: IMG_SITEMAP},
        {
          title: 'Add Case studies (if not already)',
          text: [
            'Please complete one case study form for each relevant project/talk/eventect we can reference on the website.',
            '',
            '[Case Studies form](/form/partners-case-study)',
          ].join('\n'),
        },
      ],
    },
    {
      title: 'Partners Side Panel',
      text: [
        'Not a full page. A slide-out panel showing more detail on a selected case study.',
        '',
        'Purpose of the side panel',
        '• Give quick detail without leaving the Partners page',
        '• Explain the selected item clearly',
        '• Support enquiry intent',
      ].join('\n'),
      questions: [],
      notes: [{title: 'No Questions', text: 'No questions for this page.'}],
    },
    {
      title: 'Partners Archive Page',
      text: 'If a user clicks “View All” on the main partners page, it will take them to a simple archive page with all your partners’ work. This allows you to keep a complete archive while showcasing only the best work on the main page',
      questions: [],
      notes: [{title: 'No Questions', text: 'No questions for this page.'}],
    },
    {
      title: 'Shop Page',
      text: 'Shows all courses, products and educational resources.',
      questions: [],
      notes: [{title: 'No Questions', text: 'No questions for this page.'}],
    },
    {
      title: 'Shop Product (Template) Page',
      text: 'A detailed template page for one course, product or resource.',
      questions: [
        {
          id: 'courses',
          kind: 'long',
          label: 'Courses',
          help: 'Please provide a link to one of your Graphy course payment pages. At the moment it appears as a pop-up, but is there a dedicated URL we can use? Feel free to add my email as a user on the platform (stas@stasiosdesign.com).',
          image: IMG_COURSES_EXAMPLE,
        },
        {
          id: 'packs',
          kind: 'long',
          label: 'Packs',
          help: 'If you’re offering paid drawing packs, CAD block packs, or similar, Gumroad is a good option. The subpages for packs will be slightly different from course pages, for example, packs won’t have modules. If you plan to offer packs, let me know so I can design this accordingly.',
        },
        {
          id: 'packs-format',
          kind: 'long',
          label: 'Packs Format',
          help: 'Give me an idea of what these packs will be, if you plan to sell them. Are they similar to the photo attached?',
          image: IMG_PACKS_EXAMPLE,
        },
        {
          id: 'other-products',
          kind: 'long',
          label: 'Other?',
          help: 'What other types of products will you feature in your shop apart from courses, packs, and the book?',
        },
      ],
      notes: [
        {title: 'Sitemap', image: IMG_SITEMAP},
        {
          title: 'Courses Vs Packs',
          text: [
            'Packs and courses have slightly different checkout flows. Courses require a platform where users can access and consume content through their own login dashboard (Graphy provides this, Teachable is also a good option). Packs, on the other hand, are typically one-off downloads.',
            '',
            'The course and pack cards, along with their subpages, will all be part of your Webflow site. I will design and develop this. However, the way users pay for and access these packs, courses, or products will be handled by the platform you choose.',
            '',
            'I recommend:',
            '',
            'Courses: Graphy or [Teachable](https://www.teachable.com/online-courses)',
            '',
            'Packs: [Gumroad](https://gumroad.com/)',
          ].join('\n'),
        },
      ],
    },
    {
      title: 'Architecture Page',
      text: 'Shows Tom’s architectural work, including selected projects, drawings and visuals.',
      questions: [],
      notes: [
        {
          title: 'Architectural Projects',
          text: [
            '(if not already)',
            '',
            'Please complete a form for each architectural project we plan to feature on the website.',
            '',
            '[Architectural Projects form](/form/architectural-project)',
          ].join('\n'),
        },
      ],
    },
    {
      title: 'Architecture Project (Template) Page',
      text: 'A detailed page template per architectural project.',
      questions: [],
      notes: [{title: 'No Questions', text: 'No questions for this page.'}],
    },
  ],
}

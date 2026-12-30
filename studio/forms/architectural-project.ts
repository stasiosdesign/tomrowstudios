import type {ClientForm} from '@stasiosdesign/sanity-cms'

/* The Google Form “Architectural Project Form” (June 2026), its words and their order as they
   were there; what was answered in it came across too (30 December 2026).
   Filled in once for each project. */

export const architecturalProject: ClientForm = {
  id: 'architectural-project',
  title: 'Architectural Project Form',
  several: true,
  linkOnly: true,
  sections: [
    {
      questions: [
        {id: 'project-title', kind: 'text', label: 'Project title'},
        {
          id: 'project-summary',
          kind: 'long',
          label: 'Project summary',
          help: 'Briefly explain what the project is, where it came from, and what the brief was.',
        },
        {
          id: 'key-details',
          kind: 'long',
          label: 'Key details',
          help: 'List any important details, such as location, year, programme, scale, materials, or design approach.',
        },
        {
          id: 'recognition',
          kind: 'long',
          label: 'Recognition',
          help: 'Has this project received any awards, features, high grades, exhibitions, or notable feedback?',
        },
      ],
      notes: [
        {
          title: 'Add Images',
          text: [
            'If available, please create a folder for this Project and add it below. Name the folder after the project.',
            '[Folder](https://drive.google.com/drive/folders/1NBiEsthxwVl4H09941gTRpElIrNd04BG?usp=drive_link)',
          ].join('\n'),
          after: 'recognition',
        },
        {
          title: 'Add Videos (If applicable)',
          text: [
            'The site will include videos across multiple pages, so we’ll need a video hosting service. Webflow doesn’t host or stream full videos. We’ll use Bunny.net for hosting and link it to Webflow. The cost is very low, and for a site like yours it’s unlikely to exceed £4 per month based on plays.',
            '',
            'For architectural projects, it would help to keep things organised in Bunny. In the Stream section, you can create a separate Video Library for each project, then upload the relevant videos into each one.',
            '',
            'Bunny setup steps',
            '1. Go to [bunny.net](https://bunny.net/) and sign up for the 14-day free trial.',
            '2. Once your account is created, either connect a card or add a small balance.',
            '3. In Bunny, go to the Stream section and upload all website videos.',
            '4. Add me as a user on the Bunny account (ask me for the address)',
          ].join('\n'),
          after: 'recognition',
        },
      ],
    },
  ],
}

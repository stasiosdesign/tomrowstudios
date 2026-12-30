import type {ClientForm} from '@stasiosdesign/sanity-cms'

/* The Google Form “Partners Case Study Form” (June 2026), its words and their order as they
   were there; what was answered in it came across too (30 December 2026).
   Filled in once for each case study. */

export const partnersCaseStudy: ClientForm = {
  id: 'partners-case-study',
  title: 'Partners Case Study Form',
  intro: [
    'Please use this form to share information about the firms you have worked with.',
    'Complete one form for each case study you would like to feature on the site.',
  ].join('\n'),
  several: true,
  linkOnly: true,
  sections: [
    {
      questions: [
        {id: 'client-name', kind: 'text', label: 'Client / Practice name'},
        {id: 'problem', kind: 'long', label: 'What problem did they come to you with?'},
        {id: 'what-you-did', kind: 'long', label: 'What did you do to help them?'},
        {
          id: 'what-changed',
          kind: 'long',
          label: 'What changed as a result?',
          help: 'Metrics are great if you have them, but qualitative data and reasoning are just as valuable.',
        },
      ],
      notes: [
        {
          title: 'Add Images',
          text: [
            'If available, please create a folder for this case study and add it below. Name the folder after the client or project. Upload any relevant images, screenshots ect',
            '[Folder](https://drive.google.com/drive/folders/16zkOBy_7LUXWSXWf_CIRaIN_lBUB_Yc9?usp=drive_link)',
          ].join('\n'),
          after: 'what-changed',
        },
        {
          title: 'Add Videos (If applicable)',
          text: [
            'We’ll need a video hosting service. Webflow doesn’t host or stream full videos. We can use Bunny.net for hosting and link it to Webflow. The cost is very low. For a site like yours, it’s unlikely to exceed £4 per month based on plays.',
            '',
            'Bunny setup steps',
            '1. Go to [bunny.net](https://bunny.net/) and sign up for the 14-day free trial.',
            '2. Once your account is created, either connect a card or add a small balance.',
            '3. In Bunny, go to the Stream section and upload all website videos.',
            '4. Add me as a user on the Bunny account (ask me for the address)',
          ].join('\n'),
          after: 'what-changed',
        },
      ],
    },
  ],
}

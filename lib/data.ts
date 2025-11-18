import { Service, ProcessStep, FAQ, TrustItem, CaseStudy, QuizQuestion } from '@/types';

export const trustItems: TrustItem[] = [
  { title: 'Used by Busy Founders', desc: 'Business owners who refuse to be tied to their phone' },
  { title: 'Built by Real Engineers', desc: 'Automation experts who actually write the code' },
  { title: 'Works with Your Tools', desc: 'Connects the systems you already use' },
];

export const services: Service[] = [
  {
    icon: '💬',
    title: 'AI Chat Assistants',
    description: 'Smart chatbots for your website, Instagram, Facebook, and text messages that answer questions and qualify leads 24/7.',
    bestFor: 'Businesses that get lots of basic questions',
    outcome: 'Instant responses around the clock, more qualified conversations',
  },
  {
    icon: '⚡',
    title: 'Automated Lead Follow-up',
    description: 'Multi-channel sequences that reach out via email, SMS, and voice until your leads respond or book a call.',
    bestFor: 'Sales teams that struggle to follow up fast',
    outcome: 'Never miss a lead, book more appointments automatically',
  },
  {
    icon: '🔄',
    title: 'CRM & Pipeline Automation',
    description: 'Connect your forms, calendars, payment systems, and CRM so data flows automatically and nothing falls through the cracks.',
    bestFor: 'Teams doing manual data entry every day',
    outcome: 'Clean data, clear pipeline, fewer mistakes',
  },
  {
    icon: '📊',
    title: 'Reporting Dashboards',
    description: 'Real-time dashboards that pull data from all your tools and show you what is actually working in your business.',
    bestFor: 'Owners who need clarity on their numbers',
    outcome: 'Make faster decisions with real data',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: 'Strategy Call',
    description: 'We walk through your current process, identify bottlenecks, and map out what to automate first. You bring your problems, we bring solutions. No sales pitch, just real talk about what will work.',
  },
  {
    number: 2,
    title: 'Design & Build',
    description: 'Our team designs the automation, builds it, and connects it to your existing tools. We keep you updated with weekly check-ins. You review, give feedback, and approve before launch.',
  },
  {
    number: 3,
    title: 'Launch, Test, and Improve',
    description: 'We launch the system, monitor it closely for the first two weeks, and make adjustments based on real performance. Then we train your team and hand over full control.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    businessType: 'Local HVAC Company',
    industry: '8 technicians, 40+ leads per week',
    problem: 'Owner spent 3 hours daily organizing leads, scheduling estimates, and following up with no-shows',
    result: '+22% more booked estimates, 15 hours saved per week',
    fullStory: {
      before: 'Service requests came through phone, web form, Facebook, and email. The owner manually entered every lead into a spreadsheet, then called to schedule estimates. Follow-ups were done on sticky notes. At least 10 leads per week fell through the cracks.',
      after: 'All leads now flow automatically into one system. Instant confirmation messages go out. Estimates are scheduled based on tech availability. Automated follow-up sequences reach out to leads who go quiet. Response time dropped from 4 hours to under 5 minutes.',
      emotional: 'The owner used to feel constantly behind and stressed about missed opportunities. Now the system handles the chaos, and he focuses on closing deals and training his team.',
    },
  },
  {
    id: 2,
    businessType: 'E-commerce Skincare Brand',
    industry: 'Online store, 200+ daily visitors',
    problem: 'Too many basic product questions, slow customer support, abandoned carts',
    result: '+35% recovery on abandoned carts, 24/7 instant support',
    fullStory: {
      before: 'The founder spent 2-3 hours daily answering the same questions about ingredients, shipping, and returns via email and Instagram DMs. Cart abandonment was at 70%. No way to follow up at scale.',
      after: 'AI chat assistant now handles common questions instantly on the website and Instagram. Automated email and SMS sequences recover abandoned carts. The founder only gets involved for complex issues or VIP customers.',
      emotional: 'She went from feeling overwhelmed and reactive to confident and in control. Sales grew 40% without hiring a support team.',
    },
  },
  {
    id: 3,
    businessType: 'Marketing Agency',
    industry: '12-person team, 25 active clients',
    problem: 'Manual client onboarding, scattered project updates, constant status check-ins',
    result: '10+ hours saved per week, happier clients, fewer meetings',
    fullStory: {
      before: 'New clients filled out a form, then the team manually created folders, added them to project management tools, scheduled kickoff calls, and sent welcome emails. Client updates required weekly status meetings. The team felt like they were drowning in admin work.',
      after: 'Onboarding is now fully automated. New clients are added to all systems automatically, receive personalized welcome sequences, and get access to a real-time dashboard showing project progress. Status meetings dropped by 60%.',
      emotional: 'The founder got her weekends back. The team spends time doing creative work instead of updating spreadsheets. Clients love the transparency.',
    },
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    question: 'What type of business do you run?',
    options: ['Marketing/Creative Agency', 'Local Service Business', 'E-commerce/Online Store', 'Real Estate', 'Consulting/Coaching', 'Other'],
  },
  {
    question: 'How many new leads do you get per week?',
    options: ['Less than 10', '10-25', '25-50', '50-100', 'More than 100'],
  },
  {
    question: 'What is your biggest bottleneck right now?',
    options: ['Slow response time', 'Manual data entry', 'Lost leads', 'Follow-up falls through the cracks', 'Too many scattered tools', 'Scheduling chaos'],
  },
  {
    question: 'What would you love to stop doing manually?',
    options: ['Following up with leads', 'Scheduling appointments', 'Answering the same questions', 'Updating the CRM', 'Sending proposals', 'All of the above'],
  },
];

export const faqs: FAQ[] = [
  {
    question: 'How long does it take to build an automation?',
    answer: 'Simple automations like lead follow-up sequences take 1-2 weeks. More complex systems with AI assistants and full CRM integration take 4-6 weeks. We give you a clear timeline after the strategy call.',
  },
  {
    question: 'What tools and platforms do you work with?',
    answer: 'We integrate with most popular CRMs (HubSpot, Salesforce, Pipedrive, GoHighLevel), email platforms (Mailchimp, ActiveCampaign), calendars (Calendly, Google), forms (Typeform, Jotform), SMS tools (Twilio), and more. If you use it, we can probably connect it.',
  },
  {
    question: 'Do I need to switch to new software?',
    answer: 'Usually not. We work with the tools you already have. We only recommend new tools if your current setup genuinely cannot do what you need.',
  },
  {
    question: 'What happens if something breaks?',
    answer: 'We monitor all automations for the first 30 days and fix issues immediately. After that, you can reach out anytime via email or Slack and we respond within one business day. Most clients also choose ongoing support for peace of mind.',
  },
  {
    question: 'Who owns the automations after they are built?',
    answer: 'You do. Everything is built in your accounts using your tools. You have full access and control. If you ever want to part ways, you keep everything we built.',
  },
  {
    question: 'Can I make changes to the automations myself?',
    answer: 'Yes. We build everything with clear documentation and train your team on how it works. Simple changes like updating email copy or adjusting timing can be done by you. Bigger changes like adding new workflows are easier with our help.',
  },
  {
    question: 'What if I am not technical at all?',
    answer: 'That is exactly why we exist. You do not need to understand how automation works. You just need to know what your business needs. We handle all the technical details.',
  },
  {
    question: 'Do you offer support after the system launches?',
    answer: 'Yes. Every project includes two weeks of post-launch support to fix bugs and make adjustments. After that, you can work with us on an ongoing basis or just reach out when you need help.',
  },
];

export const auditInsights: string[] = [
  'The exact bottleneck costing you the most leads right now',
  'Three quick wins you can implement this week',
  'The biggest leak in your follow-up process',
  'Which conversations you should automate first',
  'How much time you are losing to manual data entry',
  'The one integration that would save you 5+ hours per week',
  'Where your leads are falling through the cracks',
];

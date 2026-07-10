/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Testimonial, FAQItem, PricingPlan, ComparisonRow } from './types';

export const PARTNERS = [
  { name: 'etoro', logoText: 'etoro' },
  { name: 'Skyfield', logoText: 'Skyfield' },
  { name: 'MATADOR INVEST', logoText: 'MATADOR INVEST' },
  { name: 'Credily', logoText: 'Credily' },
];

export const WHY_SUBSCRIPTION_CARDS = [
  {
    id: 1,
    title: 'No Long-Winded Contracts or Proposals',
    description: 'Pay a one-time, flat-rate fee per project without committing to a long-term contract',
    iconName: 'FileText',
  },
  {
    id: 2,
    title: 'Hassle-Free Hiring',
    description: 'Stop wasting time & energy hunting for talent & start focusing on other key things for your business',
    iconName: 'Handshake',
  },
  {
    id: 3,
    title: 'Writing Services Simplified',
    description: 'Buying copywriting & content writing services made easy like shopping online from your fav brands',
    iconName: 'Smile',
  },
];

export const CONVERTS_CARDS = [
  {
    id: 1,
    title: 'Win More Traffic',
    description: 'Get more eager eyeballs on your website & offers',
    iconName: 'Eye',
  },
  {
    id: 2,
    title: 'Win More Leads',
    description: 'Attract more high-quality leads who are more likely to buy',
    iconName: 'Magnet',
  },
  {
    id: 3,
    title: 'Win More Customers',
    description: 'Sell more of your stuff',
    iconName: 'DollarSign',
  },
  {
    id: 4,
    title: 'Win More Followers',
    description: 'Grow your brand authority online',
    iconName: 'UserPlus',
  },
];

export const TRUST_REASONS = [
  {
    id: 1,
    title: 'Obsessed with personal finance',
    description: 'I know how to turn complex financial topics into simple, memorable content',
    iconName: 'Coins',
    bgColor: 'bg-[#15803d]', // green-700
    iconColor: 'text-white',
  },
  {
    id: 2,
    title: 'Obsessed with marketing',
    description: 'Tried & true marketing methods to grow your brand',
    iconName: 'Megaphone',
    bgColor: 'bg-white border-2 border-black',
    iconColor: 'text-black',
  },
  {
    id: 3,
    title: 'Obsessed with your brand',
    description: "I'll work relentlessly to grow your brand as if it were my own",
    iconName: 'Target',
    bgColor: 'bg-[#14532d]', // green-900
    iconColor: 'text-white',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$1,197',
    period: 'month',
    description: 'One request at a time',
    deliveryText: 'Pause or cancel your copywriting subscription anytime. Upgrade or downgrade whenever you\'d like, no biggie.',
    features: [
      'One request at a time',
      'Content strategy',
      'Email marketing strategy',
      'Unlimited copywriting',
      'Unlimited revisions',
      'Unlimited funnels',
      'Unlimited SEO',
      'Unlimited content',
      'Unlimited ads',
      'Monthly consultations',
      'Monthly audits',
    ],
    buttonText: 'SUBSCRIBE',
    buttonBg: 'bg-[#22c55e]', // bright green
    buttonTextColor: 'text-black',
    highlighted: false,
  },
  {
    id: 'essential',
    name: 'Essential',
    price: '$3,307',
    period: 'month',
    description: 'Two requests at a time',
    deliveryText: 'Pause or cancel your copywriting subscription anytime. Upgrade or downgrade whenever you\'d like, no biggie.',
    features: [
      'Two requests at a time',
      'Content strategy',
      'Email marketing strategy',
      'Unlimited copywriting',
      'Unlimited revisions',
      'Unlimited funnels',
      'Unlimited SEO',
      'Unlimited content',
      'Unlimited ads',
      'Monthly consultations',
      'Monthly audits',
    ],
    buttonText: 'SUBSCRIBE',
    buttonBg: 'bg-[#eb4444]', // bright red
    buttonTextColor: 'text-white',
    highlighted: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$5,497',
    period: 'month',
    description: 'Four requests at a time',
    deliveryText: 'Pause or cancel your copywriting subscription anytime. Upgrade or downgrade whenever you\'d like, no biggie.',
    features: [
      'Four requests at a time',
      'Content strategy',
      'Email marketing strategy',
      'Unlimited copywriting',
      'Unlimited revisions',
      'Unlimited funnels',
      'Unlimited SEO',
      'Unlimited content',
      'Unlimited ads',
      'Monthly consultations',
      'Monthly audits',
    ],
    buttonText: 'SUBSCRIBE',
    buttonBg: 'bg-[#22c55e]', // bright green
    buttonTextColor: 'text-black',
    highlighted: false,
  },
];

export const HOW_IT_WORKS_CARDS = [
  {
    id: 1,
    title: 'Invite Your Team',
    description: 'Invite anyone & everyone on your team, so they can submit requests & track their progress',
    iconName: 'Users',
  },
  {
    id: 2,
    title: 'Manage Effortlessly',
    description: 'See & manage projects, revisions, queues & completed tasks with ease, all in one place',
    iconName: 'Layers',
  },
  {
    id: 3,
    title: 'Try It (Risk-Free) For A Month',
    description: "If you're not happy after a month, I'll refund you every dollar back, no hard feelings",
    iconName: 'Heart',
  },
  {
    id: 4,
    title: 'Easily Pause Anytime',
    description: 'Pause or cancel your subscription anytime, takes less than 2 minutes',
    iconName: 'Pause',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Jared Wineera',
    role: 'Creative Director',
    company: 'RIVYL',
    text: '"Drew is a positive, can-do guy and brings all of his experience to the table when he approaches copywriting.\n\nHis superpower is marketing-focused copy, but he puts in very handy work across the board.\n\nI have faith that anyone working with Drew will be wrapped with his deliverable as well as his upbeat, cheerful personality. He\'s an absolute pleasure to work with!"',
    avatarInitials: 'JW',
    companyColor: 'text-[#3b82f6]',
    accentBg: 'bg-white',
  },
  {
    id: 2,
    name: 'Jake Micheli',
    role: 'Marketing Director',
    company: 'COTTON:ON',
    text: '"Andrew is an excellent copywriter who exceeded all projects prescribed to him whilst pitching practical solutions when queried on clients\' briefs.\n\nHe was able to translate a brand\'s tone of voice and personality into an excellent copy that not only painted pictures for the client but effectively communicated the brand\'s values and vision!"',
    avatarInitials: 'JM',
    companyColor: 'text-[#e11d48]',
    accentBg: 'bg-white',
  },
  {
    id: 3,
    name: 'Steph Lam',
    role: 'Brand Advisor',
    company: 'Beyond Blue',
    text: '"Andrew is incredibly warm, kind and supportive. We collaborated on projects and I\'ve had nothing but good experiences with him.\n\nEvery day Drew lights up the room with his positive can-do attitude.\n\nAnyone would be lucky to have Andrew on their team, he\'s a grade-A copywriter and an even better team player!"',
    avatarInitials: 'SL',
    companyColor: 'text-[#1d4ed8]',
    accentBg: 'bg-white',
  },
];

export const COMPARISONS: ComparisonRow[] = [
  {
    id: 1,
    feature: 'Profitable, proven copywriting',
    meText: 'Get copy that converts 100% of the time',
    meDesc: 'Get copy that converts 100% of the time',
    othersText: 'X',
    diyText: 'X',
  },
  {
    id: 2,
    feature: 'Unlimited marketing assets',
    meText: 'Request as many marketing assets as you\'d like',
    meDesc: 'Request as many marketing assets as you\'d like',
    othersText: 'X',
    diyText: 'X',
  },
  {
    id: 3,
    feature: '100% human writing',
    meText: 'Always human written copy',
    meDesc: 'Always human written copy',
    othersText: 'X',
    diyText: 'X',
  },
  {
    id: 4,
    feature: 'Guaranteed ROI',
    meText: 'Get more than what you put in',
    meDesc: 'Get more than what you put in',
    othersText: 'X',
    diyText: 'X',
  },
  {
    id: 5,
    feature: 'Quick turnaround',
    meText: 'Get your copy in as little as 1-2 days',
    meDesc: 'Get your copy in as little as 1-2 days',
    othersText: 'X',
    diyText: 'X',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'Who are the copywriters?',
    answer: "It's just me, myself & I. No AI here. Never. Only human written copy 'round these parts.",
    iconType: 'down',
  },
  {
    id: 2,
    question: 'Are designs included?',
    answer: 'No, design services are not included. I focus 100% on crafting the ultimate high-converting text copy. However, I lay out my copy inside easily readable wireframe directions so your designers can translate them to pages in minutes.',
    iconType: 'up',
  },
  {
    id: 3,
    question: 'How do I request revisions?',
    answer: 'Super easy! You can request as many edits and revisions as you want. Once the copy is in your Trello board or Slack, just leave a comment with your feedback and I will work on it until you are 100% satisfied.',
    iconType: 'up',
  },
  {
    id: 4,
    question: 'How do I pause my subscription?',
    answer: "Our billing works on a 31-day cycle. If you subscribe, use the service for 10 days, and then decide to pause — your billing cycle halts. You'll have 21 days of service remaining that you can reactivate and use anytime in the future.",
    iconType: 'up',
  },
  {
    id: 5,
    question: 'How does onboarding work?',
    answer: "After selecting a subscription plan, you'll be redirected to an onboarding form. Within 15 minutes, we'll set up a shared Trello board where you can start logging copy requests immediately. We can also schedule a quick kick-off call if you want!",
    iconType: 'up',
  },
  {
    id: 6,
    question: 'How do I add team members to collaborate?',
    answer: 'You can invite as many team members as you like to your Trello board. They can easily log requests, add comments, upload briefs, or give feedback alongside you.',
    iconType: 'up',
  },
  {
    id: 7,
    question: 'How & where can I keep track of progress?',
    answer: 'Everything is managed inside your transparent Trello workspace. You can watch your tasks move through columns like Backlog, In Progress, In Review, and Approved in real-time.',
    iconType: 'up',
  },
  {
    id: 8,
    question: 'How long does it take to get my copy?',
    answer: 'Most standard requests (emails, short ads, landing page headlines) are delivered in 1 to 2 days. More extensive projects like long-form sales pages or complete website overhauls are broken down into milestones and delivered step-by-step.',
    iconType: 'down',
  },
  {
    id: 9,
    question: 'What kinds of things can I request?',
    answer: 'You can request emails, newsletters, landing pages, sales pages, ad creatives, social media copy, blog articles, SEO content, product descriptions, video scripts — basically, if it has words and needs to sell, I will write it!',
    iconType: 'down',
  },
  {
    id: 10,
    question: 'What if I don\'t like the copy?',
    answer: 'No sweat! I offer unlimited revisions. We will tweak, adjust, and re-write the messaging until it matches your brand voice and meets your exact standards.',
    iconType: 'up',
  },
  {
    id: 11,
    question: 'Can I subscribe for just 1 month?',
    answer: 'Yes, 100%! There are no contract tie-ins or hidden commitments. You can pay for one month, request all the copy assets you need, and then pause or cancel your subscription.',
    iconType: 'up',
  },
  {
    id: 12,
    question: 'Do you offer refunds?',
    answer: 'Absolutely. If you choose a plan and decide within the first 30 days that the subscription model isn\'t a fit for your workflow, you can receive up to 50% of your current month\'s subscription back, zero hassle, no hard feelings.',
    iconType: 'up',
  },
];

import {
  Youtube,
  Music2,
  Podcast,
  Calculator,
  Compass,
  Users,
  Mic,
  TrendingUp,
  Wallet,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";
import { XIcon, TikTokIcon } from "@/components/site/SocialIcons";
import tobiAmureImg from "@/assets/hosts/tobi-amure.jpg";
import damilolaEsebameImg from "@/assets/hosts/damilola-esebame.png";

// Links with an empty/"#" href are not rendered anywhere on the site.
// Drop a real URL in and it appears automatically.
const allListenLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@TheMoneyPlaybookPodcast", icon: Youtube },
  { label: "Spotify", href: "#", icon: Music2 },
  {
    label: "Apple Podcasts",
    href: "https://podcasts.apple.com/us/podcast/the-money-playbook-podcast/id6808888683",
    icon: Podcast,
  },
];

const allSocialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/the-money-playbook-podcast/home/",
    icon: Linkedin,
  },
  { label: "X", href: "#", icon: XIcon },
  { label: "Facebook", href: "#", icon: Facebook },
  {
    label: "Instagram",
    href: "https://www.instagram.com/themoneyplaybookpodcast?utm_source=qr",
    icon: Instagram,
  },
  { label: "TikTok", href: "#", icon: TikTokIcon },
];

function isLive(link: { href?: string }) {
  return Boolean(link.href) && link.href !== "#";
}

export const listenLinks = allListenLinks.filter(isLive);
export const socialLinks = allSocialLinks.filter(isLive);

/**
 * The show has not launched yet: episodes, guests, testimonials and audience
 * figures below are illustrative placeholders. Set this to false at launch to
 * remove every "sample content" notice across the site.
 */
export const SHOW_SAMPLE_CONTENT_NOTICE = true;

export const episodeIcons = [Wallet, TrendingUp, Mic];

export const stats = [
  { value: "50K+", label: "Monthly listeners" },
  { value: "4.9", label: "Average rating" },
  { value: "40+", label: "Episodes published" },
  { value: "12", label: "Countries tuning in" },
];

export const testimonials = [
  {
    quote:
      "The only money podcast where I actually write things down. Every episode ends with a number I can act on.",
    name: "Tola A.",
    role: "Product designer",
  },
  {
    quote:
      "I paid off my last card following the cash-flow system from episode 3. No hype, just a plan.",
    name: "Kelechi M.",
    role: "Software engineer",
  },
  {
    quote:
      "Finally a show that talks about business money without pretending everyone is a millionaire.",
    name: "Ruth O.",
    role: "Bakery owner",
  },
];

export const hosts = [
  {
    name: "Tobi Opeyemi Amure",
    role: "Personal Finance and Tech Journalist",
    image: tobiAmureImg,
    url: "https://tobiamure.com",
    bio: "Tobi is a Personal Finance Analyst, Tech Creator, and Pharmacist with over seven years of experience writing for finance, tech, and crypto brands. A NFEC CFEI®-certified financial educator, his work has appeared in Investopedia, Forbes, GOBankingRates, and other widely-read outlets, and he's passionate about simplifying complex money topics for everyday readers. Based in Lagos, Nigeria.",
  },
  {
    name: "Damilola Esebame",
    role: "Personal Finance Journalist and Founder",
    image: damilolaEsebameImg,
    url: "https://esebame.com",
    bio: "Damilola is an NFEC Certified Financial Education Instructor℠ (CFEI®) and finance journalist whose work has been featured in Investing.com, FinanceFeeds, TheStreet, and FinanceBuzz. Since 2018 he has specialized in turning complex market topics into practical guidance, and grew a four-figure investment portfolio into six figures using long-term S&P 500 investing paired with carefully managed debt financing.",
  },
];

export const reasons = [
  {
    title: "Numbers, not vibes",
    body: "Every episode ends with concrete figures, frameworks, and next steps you can apply this month.",
    icon: Calculator,
  },
  {
    title: "The full money spectrum",
    body: "Budgeting and debt through investing, business cash flow, taxes, and generational wealth.",
    icon: Compass,
  },
  {
    title: "Learn from practitioners",
    body: "Guests who manage real money: founders, fund managers, advisors, and people who rebuilt after loss.",
    icon: Users,
  },
];

export const faqs = [
  {
    q: "What is The Money Playbook Podcast?",
    a: "A weekly show about how people actually earn, invest, and protect money, told through honest conversations.",
  },
  {
    q: "Who is it for?",
    a: "Anyone who wants practical money strategy without jargon: earners, founders, and first-time investors.",
  },
  {
    q: "How often do episodes drop?",
    a: "New episodes are released weekly.",
  },
  {
    q: "Can I suggest a guest?",
    a: "Yes. Use the Be a Guest page to pitch yourself or someone whose money story deserves airtime.",
  },
  {
    q: "Who is behind The Money Playbook Podcast?",
    a: "The Money Playbook Podcast is hosted by Tobi Opeyemi Amure, Personal Finance Journalist and Founder, and Damilola Esebame, Personal Finance and Tech Journalist. Together they break down earning, investing, and protecting money with real guests and real numbers.",
  },
];

export const audienceHighlights = [
  { value: "50K+", label: "Monthly downloads" },
  { value: "68%", label: "Aged 25–44" },
  { value: "12", label: "Countries reached" },
  { value: "3.2x", label: "Avg. listens per episode" },
];

export const sponsorTiers = [
  {
    name: "Pre-roll",
    price: "$450",
    unit: "per episode",
    blurb: "15–30 second read at the top of the episode, before the intro.",
    perks: ["Host-read spot", "Link in show notes", "One social mention"],
  },
  {
    name: "Mid-roll",
    price: "$750",
    unit: "per episode",
    blurb: "60 second host-read spot placed inside the conversation.",
    featured: true,
    perks: [
      "Host-read spot with your talking points",
      "Link in show notes + newsletter",
      "Two social mentions",
      "Performance recap after 30 days",
    ],
  },
  {
    name: "Season partner",
    price: "$6,000",
    unit: "per 10 episodes",
    blurb: "Presenting sponsor across a full season, on every placement.",
    perks: [
      "Pre-roll + mid-roll on every episode",
      '"Presented by" billing on episode pages',
      "Dedicated newsletter feature",
      "Custom segment or listener offer",
    ],
  },
];

export const sponsorFormats = [
  "Host-read audio spots (pre-roll, mid-roll, post-roll)",
  "Show-notes placement with a tracked link",
  "Newsletter feature to our subscriber list",
  "Custom listener offer or promo code",
  "Branded segment or mini-series",
];

export const sponsorContact = {
  email: "sponsors@themoneyplaybookpod.com",
  responseTime: "We reply to sponsorship enquiries within 2 business days.",
};

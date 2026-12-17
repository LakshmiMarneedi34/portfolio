import { profile, roles, skillGroups, about } from '../data';

/**
 * Offline answers used when the AI endpoint isn't available
 * (for example on a static host without an API key). Simple keyword matching.
 */
const rules: { test: RegExp; answer: () => string }[] = [
  {
    test: /\b(hire|why|fit|strength|good|best|stand out)\b/i,
    answer: () =>
      `${profile.firstName} brings ${about.years} years of React and TypeScript experience on enterprise products, a habit of building reusable components that speed teams up (her component library cut development time by 40% at Kitaab), and strong testing and code review practice.`,
  },
  {
    test: /\b(stack|tech|skill|tools?|know|language|framework)\b/i,
    answer: () =>
      `Her core stack is ${skillGroups[1].items.slice(0, 4).join(', ')} with ${skillGroups[0].items.slice(0, 2).join(' and ')}. She also works with ${skillGroups[2].items.slice(0, 3).join(', ')}, tests with ${skillGroups[3].items.slice(0, 3).join(', ')}, and has backend experience in Go and MongoDB.`,
  },
  {
    test: /\b(open|available|looking|job|role|opportunit|notice|relocat)\b/i,
    answer: () =>
      `Yes, ${profile.firstName} is open to senior frontend roles. For details like notice period or location preferences, email her at ${profile.email}.`,
  },
  {
    test: /\b(contact|email|reach|linkedin|github|call|phone)\b/i,
    answer: () => `Email is quickest: ${profile.email}. You can also find her on LinkedIn (${profile.linkedin}) and GitHub (${profile.github}).`,
  },
  {
    test: /\b(experience|work|company|companies|current|now|job history|career|years)\b/i,
    answer: () =>
      `${profile.firstName} has ${about.years} years of experience. ${roles
        .map((r) => `${r.title} at ${r.company} (${r.start} – ${r.end})`)
        .join('; ')}.`,
  },
  {
    test: /\b(certif|claude|anthropic|ai)\b/i,
    answer: () =>
      `She is a Claude Certified Architect – Foundations (Anthropic, 2026), and uses AI tools like Claude Code and Cursor daily while reviewing everything they produce.`,
  },
  {
    test: /\b(study|education|degree|college|university)\b/i,
    answer: () => `She holds a BSc in Mathematics, Physics and Computer Science from Adikavi Nannaya University (2017 – 2021).`,
  },
  {
    test: /\b(where|location|based|live|city)\b/i,
    answer: () => `She's based in ${profile.location}.`,
  },
];

export function localAnswer(question: string): string {
  const hit = rules.find((r) => r.test.test(question));
  if (hit) return hit.answer();
  return `I can answer questions about ${profile.firstName}'s experience, skills, certification and availability. For anything else, email her at ${profile.email}.`;
}

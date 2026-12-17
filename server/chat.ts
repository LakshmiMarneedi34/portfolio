import Anthropic from '@anthropic-ai/sdk';
import { profile, roles, skillGroups, about } from '../src/data';

/**
 * Shared chat handler for the "Ask my AI" assistant.
 * Used by the Vercel function (api/chat.ts) and by the Vite dev server middleware.
 * Reads ANTHROPIC_API_KEY from the environment; the key never reaches the browser.
 */

const MAX_TURNS = 12; // only the most recent turns are sent, to bound cost
const MAX_CHARS = 600; // per message

function buildSystemPrompt() {
  const jobs = roles
    .map((r) => `- ${r.title} at ${r.company} (${r.start} – ${r.end}, ${r.location}): ${r.highlights.join(' ')} Stack: ${r.stack.join(', ')}.`)
    .join('\n');
  const skills = skillGroups.map((g) => `- ${g.name}: ${g.items.join(', ')}`).join('\n');

  return `You are the assistant on ${profile.shortName}'s personal portfolio website. Visitors are usually recruiters, hiring managers and other developers. Answer their questions about ${profile.firstName}: her experience, skills, the kind of work she enjoys, and how to contact her.

Facts you can rely on:
Name: ${profile.name} (goes by ${profile.firstName})
Role: ${profile.role}, ${profile.location}
Experience: ${about.years} years of professional frontend development
Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}
Availability: open to senior frontend roles
Summary: ${about.summary}

Work history:
${jobs}

Skills:
${skills}

Certification: Claude Certified Architect – Foundations (CCA-F), Anthropic, 2026.
Education: BSc in Mathematics, Physics and Computer Science, Adikavi Nannaya University, 2017–2021.

How to answer:
- Keep answers short and friendly: two to four sentences, or a few short bullets when listing things. Plain text, no headings.
- Speak about ${profile.firstName} in the third person.
- Only state facts listed above. If you don't know something (salary expectations, notice period, personal life, opinions she hasn't shared), say you don't have that detail and suggest emailing her at ${profile.email}.
- If a visitor asks for something unrelated to ${profile.firstName} or her work, briefly say you can only help with questions about her and suggest one.
- When it helps a recruiter, point out how her experience matches what they describe, without exaggerating.`;
}

const SYSTEM_PROMPT = buildSystemPrompt();

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export class ChatInputError extends Error {}

function sanitize(raw: unknown): Anthropic.MessageParam[] {
  if (!Array.isArray(raw)) throw new ChatInputError('messages must be an array');
  const turns = raw
    .filter(
      (m): m is ChatTurn =>
        !!m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim() !== '',
    )
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  // The conversation sent to the API must start with a user turn and end with one.
  while (turns.length && turns[0].role !== 'user') turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== 'user') {
    throw new ChatInputError('the last message must come from the user');
  }
  return turns;
}

let client: Anthropic | null = null;

/** Returns a stream of plain-text chunks for the assistant's reply. */
export function streamChat(rawMessages: unknown): ReadableStream<Uint8Array> {
  const messages = sanitize(rawMessages);
  client ??= new Anthropic();
  const encoder = new TextEncoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const stream = client!.beta.messages.stream({
          model: 'claude-opus-5-5',
          max_tokens: 1024, // replies are deliberately short (2–4 sentences)
          output_config: { effort: 'low' },
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          system: [{ type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } }],
          messages,
        });
        stream.on('text', (delta) => controller.enqueue(encoder.encode(delta)));
        const final = await stream.finalMessage();
        if (final.stop_reason === 'refusal') {
          controller.enqueue(
            encoder.encode(`I can't help with that one. Ask me about ${profile.firstName}'s experience or skills instead.`),
          );
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });
}

/** Web-standard handler shared by Vercel and the dev server. */
export async function handleChatRequest(request: Request): Promise<Response> {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  if (!process.env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_AUTH_TOKEN) {
    return new Response('AI assistant is not configured', { status: 503 });
  }
  let body: { messages?: unknown };
  try {
    body = await request.json();
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }
  try {
    const stream = streamChat(body.messages);
    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    if (err instanceof ChatInputError) return new Response(err.message, { status: 400 });
    throw err;
  }
}

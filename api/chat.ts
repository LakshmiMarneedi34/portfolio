import { handleChatRequest } from '../server/chat';

// Vercel serverless function: POST /api/chat
// Set ANTHROPIC_API_KEY in the Vercel project's environment variables.
export async function POST(request: Request) {
  try {
    return await handleChatRequest(request);
  } catch (err) {
    console.error('chat error', err);
    return new Response('The assistant is unavailable right now', { status: 502 });
  }
}

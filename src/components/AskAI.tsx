import { forwardRef, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Icon } from './Icons';
import { localAnswer } from '../lib/localAnswers';
import { profile } from '../data';

interface Turn {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = ['What’s her tech stack?', 'Why should we hire her?', 'Is she open to new roles?', 'Tell me about her experience'];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Hero chat card. Streams answers from /api/chat (Claude); falls back to offline answers if unavailable. */
const AskAI = forwardRef<HTMLInputElement>(function AskAI(_, inputRef) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns]);

  const appendToLast = (text: string) =>
    setTurns((t) => {
      const copy = t.slice();
      copy[copy.length - 1] = { ...copy[copy.length - 1], content: copy[copy.length - 1].content + text };
      return copy;
    });

  /** Types an offline answer out word by word so it feels like the streamed one. */
  const typeOut = async (text: string) => {
    for (const word of text.split(/(\s+)/)) {
      appendToLast(word);
      await sleep(18);
    }
  };

  const ask = async (question: string) => {
    const q = question.trim();
    if (!q || busy) return;
    const history: Turn[] = [...turns, { role: 'user', content: q }];
    setTurns([...history, { role: 'assistant', content: '' }]);
    setInput('');
    setBusy(true);

    let received = false;
    try {
      if (offline) throw new Error('offline');
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) throw new Error(`status ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          received = true;
          appendToLast(chunk);
        }
      }
      if (!received) throw new Error('empty reply');
    } catch {
      if (!received) {
        setOffline(true);
        await typeOut(localAnswer(q));
      } else {
        appendToLast('\n\n(The connection dropped. Ask again to continue.)');
      }
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  return (
    <div className="ask">
      <div className="ask-glow" aria-hidden="true" />
      <div className="ask-inner">
        <div className="ask-head">
          <span className="ask-icon">{Icon.sparkle}</span>
          <div>
            <p className="ask-title">Ask my AI anything about me</p>
            <p className="ask-sub">{offline ? 'Quick answers mode' : 'Powered by Claude'}</p>
          </div>
          <span className={`ask-live${offline ? ' is-off' : ''}`} aria-hidden="true" />
        </div>

        <div className="ask-log" ref={logRef} aria-live="polite" aria-busy={busy}>
          {turns.length === 0 ? (
            <p className="ask-empty">
              Hi! I’m {profile.firstName}’s assistant. Ask about her experience, skills or availability, or pick a
              question below.
            </p>
          ) : (
            turns.map((t, i) => (
              <div key={i} className={`bubble bubble-${t.role}`}>
                {t.content || <span className="dots" aria-label="Thinking"><i /><i /><i /></span>}
              </div>
            ))
          )}
        </div>

        <div className="ask-chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" className="chip-btn" disabled={busy} onClick={() => void ask(s)}>
              {s}
            </button>
          ))}
        </div>

        <form className="ask-form" onSubmit={onSubmit}>
          <label htmlFor="ask-input" className="sr-only">
            Your question
          </label>
          <input
            id="ask-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. Has she led code reviews?"
            maxLength={600}
            autoComplete="off"
          />
          <button type="submit" className="ask-send" disabled={busy || !input.trim()} aria-label="Send question">
            {Icon.send}
          </button>
        </form>
      </div>
    </div>
  );
});

export default AskAI;

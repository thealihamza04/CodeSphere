import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { LuGamepad2, LuX, LuSend, LuRotateCcw, LuFlag } from "react-icons/lu";

// Word chain: each name must start with the last letter of the previous one.
// Only names from the page's own A–Z list count, and none can be used twice.

const letters = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const firstLetter = (s) => (s.toLowerCase().match(/[a-z]/) || [""])[0];
const lastLetter = (s) => (s.toLowerCase().match(/[a-z](?=[^a-z]*$)/) || [""])[0];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

const WordChain = ({ terms }) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [used, setUsed] = useState(new Set());
  const [needed, setNeeded] = useState("");
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // "Vue", "vue.js" and "VueJS" all find Vue.js
  const lookup = useMemo(() => {
    const map = new Map();
    terms.forEach((item) => {
      const key = letters(item.term);
      if (!key) return;
      map.set(key, item);
      const bare = key.replace(/js$/, "");
      if (bare && bare !== key && !map.has(bare)) map.set(bare, item);
    });
    return map;
  }, [terms]);

  const unusedStartingWith = (letter, usedSet) =>
    terms.filter((t) => firstLetter(t.term) === letter && lastLetter(t.term) && !usedSet.has(t.term));

  const start = () => {
    const first = pick(terms.filter((t) => firstLetter(t.term) && lastLetter(t.term)));
    const next = lastLetter(first.term);
    setUsed(new Set([first.term]));
    setNeeded(next);
    setScore(0);
    setOver(false);
    setInput("");
    setMessages([
      { from: "bot", text: "Let's play word chain. I name a tech, you reply with one that starts with my last letter." },
      { from: "bot", item: first, ask: next },
    ]);
  };

  const toggle = () => {
    if (!open && messages.length === 0) start();
    setOpen(!open);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
    inputRef.current?.focus();
  }, [open, messages]);

  const submit = (e) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw || over) return;
    setInput("");
    const said = { from: "you", text: raw };
    const item = lookup.get(letters(raw)) || lookup.get(letters(raw).replace(/js$/, ""));

    let reply;
    if (firstLetter(raw) !== needed) {
      reply = { from: "bot", text: `“${raw}” doesn't start with “${needed.toUpperCase()}”. Try again.` };
    } else if (!item) {
      reply = { from: "bot", text: `I don't have “${raw}” in this page's list. Try another ${needed.toUpperCase()} name.` };
    } else if (used.has(item.term)) {
      reply = { from: "bot", text: `${item.term} was already used. Pick a different one.` };
    }
    if (reply) {
      setMessages((m) => [...m, said, reply]);
      return;
    }

    const usedNow = new Set(used).add(item.term);
    const newScore = score + 1;
    const options = unusedStartingWith(lastLetter(item.term), usedNow);
    setScore(newScore);

    if (options.length === 0) {
      setOver(true);
      setUsed(usedNow);
      setMessages((m) => [
        ...m,
        { from: "you", text: item.term },
        { from: "bot", text: `I can't think of anything starting with “${lastLetter(item.term).toUpperCase()}”. You win with ${newScore} ${newScore === 1 ? "word" : "words"}!` },
      ]);
      return;
    }

    const mine = pick(options);
    usedNow.add(mine.term);
    setUsed(usedNow);
    setNeeded(lastLetter(mine.term));
    setMessages((m) => [...m, { from: "you", text: item.term }, { from: "bot", item: mine, ask: lastLetter(mine.term) }]);
  };

  const giveUp = () => {
    const answers = unusedStartingWith(needed, used);
    const example = answers.length ? pick(answers).term : null;
    setOver(true);
    setMessages((m) => [
      ...m,
      { from: "you", text: "I give up" },
      {
        from: "bot",
        text: `${example ? `You could have said ${example}. ` : ""}Final score: ${score} ${score === 1 ? "word" : "words"}.`,
      },
    ]);
  };

  return (
    <div className="fixed z-40 bottom-4 right-4">
      {open && (
        <section
          aria-label="Tech word chain game"
          className="absolute bottom-14 right-0 flex flex-col w-[min(22rem,calc(100vw-2rem))] h-[min(30rem,calc(100vh-6rem))] overflow-hidden border shadow-xl rounded-2xl border-base-content/15 bg-base-100"
        >
          <header className="flex items-center justify-between gap-2 px-4 py-3 border-b border-base-content/15">
            <div>
              <h2 className="text-sm font-bold text-base-content">Tech word chain</h2>
              <p className="text-xs text-base-content/60">Score: {score}</p>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={start} className="p-1.5 rounded-lg text-base-content/60 hover:bg-base-200 hover:text-base-content" aria-label="New game" title="New game">
                <LuRotateCcw className="size-4" />
              </button>
              <button type="button" onClick={() => setOpen(false)} className="p-1.5 rounded-lg text-base-content/60 hover:bg-base-200 hover:text-base-content" aria-label="Close game">
                <LuX className="size-4" />
              </button>
            </div>
          </header>

          <ol ref={listRef} className="flex flex-col flex-1 gap-2 px-4 py-3 overflow-y-auto" aria-live="polite">
            {messages.map((msg, i) => (
              <li
                key={i}
                className={`max-w-[85%] px-3 py-2 text-sm leading-snug rounded-2xl ${msg.from === "you"
                  ? "self-end bg-primary text-primary-content rounded-br-md"
                  : "self-start bg-base-200 text-base-content rounded-bl-md"
                  }`}
              >
                {msg.item ? (
                  <>
                    <span className="font-bold">{msg.item.term}</span>
                    <span className="block mt-0.5 text-xs text-base-content/60">{msg.item.brief}</span>
                    <span className="block mt-1.5 text-xs font-semibold">
                      Your turn: a name starting with “{msg.ask.toUpperCase()}”
                    </span>
                  </>
                ) : (
                  msg.text
                )}
              </li>
            ))}
          </ol>

          {over ? (
            <div className="p-3 border-t border-base-content/15">
              <button type="button" onClick={start} className="w-full btn btn-primary btn-sm">
                Play again
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex items-center gap-2 p-3 border-t border-base-content/15">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={needed ? `Starts with “${needed.toUpperCase()}”…` : ""}
                aria-label="Your answer"
                autoComplete="off"
                className="flex-1 min-w-0 px-3 py-2 text-sm border rounded-full outline-none border-base-content/15 bg-base-200/40 focus:border-primary"
              />
              <button type="submit" className="p-2 rounded-full bg-primary text-primary-content disabled:opacity-40" disabled={!input.trim()} aria-label="Send">
                <LuSend className="size-4" />
              </button>
              <button type="button" onClick={giveUp} className="p-2 rounded-full text-base-content/60 hover:bg-base-200 hover:text-base-content" aria-label="Give up" title="Give up">
                <LuFlag className="size-4" />
              </button>
            </form>
          )}
        </section>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className="flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-full shadow-lg bg-primary text-primary-content"
      >
        {open ? <LuX className="size-4" /> : <LuGamepad2 className="size-4" />}
        {open ? "Close" : "Word chain"}
      </button>
    </div>
  );
};

WordChain.propTypes = {
  terms: PropTypes.arrayOf(
    PropTypes.shape({ term: PropTypes.string.isRequired, brief: PropTypes.string })
  ).isRequired,
};

export default WordChain;

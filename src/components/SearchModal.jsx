import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlight({ text, q }) {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, 'gi'));
  return parts.map((p, i) =>
    p.toLowerCase() === q.toLowerCase() ? <mark key={i}>{p}</mark> : p
  );
}

function snippet(body, q) {
  const i = body.toLowerCase().indexOf(q.toLowerCase());
  if (i === -1) return '';
  const start = Math.max(0, i - 30);
  return (start > 0 ? '…' : '') + body.slice(start, i + q.length + 60) + '…';
}

export default function SearchModal() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [index, setIndex] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    if (!index) {
      fetch('/search-index.json').then((r) => r.json()).then(setIndex).catch(() => setIndex([]));
    }
  }, [open, index]);

  const term = q.trim();
  const results =
    term && index
      ? index
          .filter((p) =>
            [p.title, p.body, p.tags].some((s) => s.toLowerCase().includes(term.toLowerCase()))
          )
          .slice(0, 8)
      : [];

  function close() {
    setOpen(false);
    setQ('');
  }

  return (
    <>
      <button className="search-btn" onClick={() => setOpen(true)} aria-label="검색">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <line x1="15.5" y1="15.5" x2="21" y2="21" />
        </svg>
      </button>

      {open && (
        <div className="search-backdrop" onClick={close}>
          <div className="search-box" onClick={(e) => e.stopPropagation()}>
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="search..."
            />
            {term && index && results.length === 0 && (
              <p className="search-empty">No results</p>
            )}
            <ul>
              {results.map((p) => (
                <li key={p.id}>
                  <Link href={`/post/${p.id}`} onClick={close}>
                    <strong><Highlight text={p.title} q={term} /></strong>
                    <span className="search-date">{p.date}</span>
                    <span className="search-snip"><Highlight text={snippet(p.body, term)} q={term} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
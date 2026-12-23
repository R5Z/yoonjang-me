import { useEffect, useRef, useState } from 'react';
import s from './WorksGrid.module.css';

const DESKTOP_GROUP = 4;
const MOBILE_GROUP = 2;

function Field({ label, value, wide }) {
  if (!value) return null;
  return (
    <div className={wide ? `${s.field} ${s.wide}` : s.field}>
      <div className={s.label}>{label}</div>
      <div>{value}</div>
    </div>
  );
}

function Cell({ work, state, onToggle, hideOnMobile }) {
  const cls = [s.cell, hideOnMobile ? s.deskOnly : ''].filter(Boolean).join(' ');

  if (!work) {
    return (
      <div className={`${cls} ${s.empty} ${state === 'shrunk' ? s.shrunk : ''}`}>
        <span className={s.kind}>다음 작업</span>
      </div>
    );
  }

  const open = state === 'open';
  const titleText = work.serviceUrl && open ? (
    <a
      className={`${s.title} ${s.titleLink}`}
      href={work.serviceUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      {work.title}
    </a>
  ) : (
    <span className={s.title}>{work.title}</span>
  );
  const headInner = (
    <>
      <span className={s.kind}>{work.kind}</span>
      <span className={s.titleBox}>
        <span className={s.summary}>{work.summary}</span>
        {titleText}
      </span>
    </>
  );
  return (
    <div className={`${cls} ${s.work} ${s[state]}`}>
      {open ? (
        <div className={s.head} onClick={onToggle}>
          {headInner}
        </div>
      ) : (
        <button type="button" className={s.head} onClick={onToggle} aria-expanded={false}>
          {headInner}
        </button>
      )}
      {open && (
        <div className={work.image ? s.detail : `${s.detail} ${s.textOnly}`}>
          {work.image && (
            <img className={s.shot} src={work.image} alt={`${work.title} 화면`} />
          )}
          <div className={s.info}>
            <Field label="Role" value={work.role} />
            <Field label="Stack" value={work.stack} />
            <Field label="Result" value={work.result} wide />
            <div className={s.links}>
              {work.repoUrl && (
                <a
                  href={work.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={work.image ? undefined : s.button}
                >
                  Repo
                </a>
              )}
              {work.postUrl && <a href={work.postUrl}>Read the Process</a>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Group({ items }) {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    if (open === null) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const toggle = (i) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null && window.matchMedia('(max-width: 768px)').matches) {
      requestAnimationFrame(() => {
        ref.current?.children[i]?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
    }
  };

  const style =
    open === null
      ? undefined
      : {
          '--cols': open % 2 === 0 ? 'minmax(0,5fr) minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,5fr)',
          '--rows': open < 2 ? 'minmax(0,5fr) minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,5fr)',
        };

  return (
    <section
      ref={ref}
      className={s.group}
      style={style}
    >
      {items.map((it, i) => (
        <Cell
          key={it.work ? it.work.id : `empty-${it.index}`}
          work={it.work}
          hideOnMobile={it.hideOnMobile}
          state={open === null ? 'rest' : open === i ? 'open' : 'shrunk'}
          onToggle={() => toggle(i)}
        />
      ))}
    </section>
  );
}

export default function WorksGrid({ works }) {
  // 데스크톱은 4의 배수, 모바일은 2의 배수
  const total = Math.max(1, Math.ceil(works.length / DESKTOP_GROUP)) * DESKTOP_GROUP;
  const mobileTotal = Math.max(1, Math.ceil(works.length / MOBILE_GROUP)) * MOBILE_GROUP;
  const cells = Array.from({ length: total }, (_, index) => ({
    index,
    work: works[index] || null,
    hideOnMobile: index >= mobileTotal,
  }));
  const groups = [];
  for (let i = 0; i < cells.length; i += DESKTOP_GROUP) groups.push(cells.slice(i, i + DESKTOP_GROUP));

  return (
    <div>
      {groups.map((g, i) => (
        <Group key={i} items={g} />
      ))}
    </div>
  );
}
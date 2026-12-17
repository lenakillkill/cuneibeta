'use client';

import { useMemo, useState } from 'react';

type Kind = 'photo' | 'tracing' | 'other';
type Item = { kind: Kind; title: string; src: string; note?: string; credit?: string };
type Line = { number: number; signs: string; transliteration: string; translation: string; notes?: string; evidence: Item[] };

// EDIT THIS DATA to add your edition and evidence. Put image files in /public/materials
// and reference them as /materials/your-file.jpg.
const edition = {
  title: 'The Example Cuneiform Text',
  subtitle: 'A digital edition with line-by-line material documentation',
  objectNumber: 'BM 00000 (placeholder)',
  collection: 'Collection / institution',
  provenance: 'Findspot / provenance',
  date: 'Period / date',
  language: 'Sumerian / Akkadian / other',
  script: 'Cuneiform',
  editor: 'Editor name',
  introduction: 'Add a short introduction to the tablet, its contents, editorial principles and the history of the object. This text can be replaced with your own description.',
};

const lines: Line[] = [
  { number: 1, signs: '𒀀 𒈗 𒆠 𒂗', transliteration: 'a-lugal ki-en', translation: 'The king of the land …', notes: 'Add line-specific philological notes here.', evidence: [
    { kind: 'photo', title: 'Obverse, line 1', src: '/materials/example-obverse.jpg', note: 'Close-up photograph of the line.', credit: 'Photograph: your name / institution' },
    { kind: 'tracing', title: 'Hand copy, line 1', src: '/materials/example-tracing.svg', note: 'Epigraphic hand copy.' },
  ]},
  { number: 2, signs: '𒌉 𒀀 𒈾', transliteration: 'dumu a-na', translation: 'The child of …', evidence: [
    { kind: 'photo', title: 'Reverse, line 2', src: '/materials/example-reverse.jpg', note: 'Replace with your photograph.' },
    { kind: 'other', title: 'Collation note', src: '', note: 'Record a join, collation, parallel passage or other supporting evidence here.' },
  ]},
  { number: 3, signs: '𒈬 𒊒', transliteration: 'mu-ru', translation: '[Translation to be supplied]', evidence: [] },
];

const labels: Record<Kind, string> = { photo: 'Photographs', tracing: 'Tracings & hand copies', other: 'Other material' };
const kinds: Kind[] = ['photo', 'tracing', 'other'];

function EvidenceCard({ item }: { item: Item }) {
  const [zoom, setZoom] = useState(false);
  return <article className="evidence-card">
    {item.src ? <button className="image-button" onClick={() => setZoom(true)} aria-label={`Enlarge ${item.title}`}>
      {/* Native img is intentional: supplied files may have varying dimensions and formats. */}
      <img src={item.src} alt={item.title} onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
      <span className="zoom-hint">View image ↗</span>
    </button> : <div className="no-image">Textual / documentary note</div>}
    <div className="evidence-caption"><strong>{item.title}</strong>{item.note && <p>{item.note}</p>}{item.credit && <small>{item.credit}</small>}</div>
    {zoom && <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={() => setZoom(false)}><button className="close-lightbox" onClick={() => setZoom(false)}>Close ×</button><img src={item.src} alt={item.title} /></div>}
  </article>;
}

function EditionLine({ line }: { line: Line }) {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState<Kind[]>(['photo', 'tracing', 'other']);
  const filtered = useMemo(() => line.evidence.filter(item => visible.includes(item.kind)), [line.evidence, visible]);
  const toggle = (kind: Kind) => setVisible(current => current.includes(kind) ? current.filter(k => k !== kind) : [...current, kind]);
  return <section className="edition-line" id={`line-${line.number}`}>
    <div className="line-main">
      <div className="line-number">{String(line.number).padStart(2, '0')}</div>
      <div className="line-text">
        <div className="signs">{line.signs}</div>
        <div className="transliteration">{line.transliteration}</div>
        <div className="translation">{line.translation}</div>
        {line.notes && <details className="philology"><summary>Editorial note</summary><p>{line.notes}</p></details>}
      </div>
      <button className={`expand-button ${open ? 'expanded' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`evidence-${line.number}`}>
        {open ? 'Hide evidence' : 'View evidence'} <span>{open ? '−' : '+'}</span>
      </button>
    </div>
    {open && <div className="evidence-panel" id={`evidence-${line.number}`}>
      <div className="evidence-toolbar">
        <div><span className="eyebrow">DOCUMENTATION</span><h3>Evidence for line {line.number}</h3></div>
        <div className="filters" aria-label="Filter evidence types">
          {kinds.map(kind => <label key={kind} className="filter"><input type="checkbox" checked={visible.includes(kind)} onChange={() => toggle(kind)} />{labels[kind]}</label>)}
        </div>
      </div>
      {filtered.length ? <div className="evidence-grid">{filtered.map((item, index) => <EvidenceCard key={`${item.title}-${index}`} item={item} />)}</div> : <p className="empty">No evidence in the selected categories for this line.</p>}
      {!line.evidence.length && <p className="empty">No materials have been added to this line yet.</p>}
    </div>}
  </section>;
}

export default function Home() {
  return <main>
    <header className="site-header"><a className="wordmark" href="#top">CUNEIFORM <span>·</span> EDITION</a><nav><a href="#introduction">Introduction</a><a href="#text">Text</a><a href="#about">About this edition</a></nav></header>
    <section className="hero" id="top">
      <div className="eyebrow">DIGITAL TEXT EDITION <span> / </span> {edition.script.toUpperCase()}</div>
      <h1>{edition.title}</h1><p className="subtitle">{edition.subtitle}</p>
      <div className="metadata">{[["OBJECT NUMBER", edition.objectNumber], ["COLLECTION", edition.collection], ["PROVENANCE", edition.provenance], ["DATE", edition.date], ["LANGUAGE", edition.language]].map(([label, value]) => <div className="metadata-item" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
    </section>
    <section className="intro" id="introduction"><div className="section-label">01 / INTRODUCTION</div><div><h2>About the tablet</h2><p>{edition.introduction}</p></div></section>
    <section className="text-section" id="text"><div className="text-heading"><div><div className="section-label">02 / THE TEXT</div><h2>Transcription & evidence</h2></div><p>Select any line to consult its photographs, tracings and supporting documentation.</p></div>
      <div className="edition-legend"><span><i className="legend-signs"/> Cuneiform signs</span><span><i className="legend-trans"/> Transliteration</span><span><i className="legend-translation"/> Translation</span></div>
      <div className="lines">{lines.map(line => <EditionLine key={line.number} line={line} />)}</div>
    </section>
    <footer id="about"><div className="footer-mark">C·E</div><div><strong>About this edition</strong><p>Edited by {edition.editor}. Add bibliography, sigla, acknowledgements, image permissions and citation instructions here.</p></div><span className="footer-note">A WORK IN PROGRESS</span></footer>
  </main>;
}

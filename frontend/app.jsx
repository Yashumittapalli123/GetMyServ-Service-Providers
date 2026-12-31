import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { House, Bookmark, Search, X, Wrench, Zap, Sparkles, Hammer, PaintRoller,
  LayoutGrid, MapPin, Star, ArrowUpRight, ArrowDownWideNarrow } from 'lucide-react';
import { filterProviders } from './filter.js';
import '@fontsource-variable/manrope';
import './style.css';

const icons = { Plumbing: Wrench, Electrical: Zap, Cleaning: Sparkles,
  Carpentry: Hammer, Painting: PaintRoller };

function Provider({ p, saved, toggle, open }) {
  const Icon = icons[p.category];
  return <article>
    <div className="row">
      <span className={'tile ' + p.category}><Icon size={30}/></span>
      <div><h3>{p.name}</h3><span className="location"><MapPin size={15}/> {p.city}</span></div>
      <button className="mark" aria-label={'Save ' + p.name} aria-pressed={saved}
        onClick={toggle}><Bookmark fill={saved ? 'currentColor' : 'none'} size={20}/></button>
    </div>
    <div className="row meta">
      <span className={'tag ' + p.category}>{p.category}</span>
      <span className="rating"><Star size={16} fill="#ffb32e" color="#ffb32e"/>
        <strong>{p.rating}</strong> ({p.reviews} reviews)</span>
    </div>
    <footer>From <strong>₹{p.price}</strong>
      <button onClick={open}>View details <ArrowUpRight size={17}/></button>
    </footer>
  </article>;
}

function Details({ p, close }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return <dialog ref={ref} onClose={close} aria-labelledby="title">
    <button className="mark" aria-label="Close" onClick={() => ref.current.close()}><X/></button>
    <span className={'tag ' + p.category}>{p.category}</span>
    <h2 id="title">{p.name}</h2>
    <p>{p.city} · {p.rating} stars from {p.reviews} reviews</p>
    <h3>Services</h3><p>{p.services}.</p>
    <strong>Starting at ₹{p.price}</strong>
  </dialog>;
}

function App() {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('Recommended');
  const [selected, select] = useState(null);
  const [onlySaved, showSaved] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('savedProviders')) || []; }
    catch { return []; }
  });

  async function load() {
    setData(null);
    try {
      const response = await fetch('/api/providers');
      if (!response.ok) throw new Error();
      setData(await response.json());
    } catch { setData('error'); }
  }
  useEffect(() => { load(); }, []);

  function toggle(id) {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem('savedProviders', JSON.stringify(next)); }
    catch { /* Saved items still work in memory. */ }
  }
  function reset() {
    setQuery('');
    setCategory('');
    showSaved(false);
    setSort('Recommended');
  }

  const ready = Array.isArray(data);
  const rows = filterProviders(ready ? data : [], query, category)
    .filter(p => !onlySaved || saved.includes(p.id));
  if (sort === 'Highest rated') rows.sort((a,b) => b.rating - a.rating);
  if (sort === 'Lowest price') rows.sort((a,b) => a.price - b.price);

  return <>
    <header><nav>
      <button className="brand" onClick={reset}><i><House size={23}/></i>GetMy<span>Serv</span></button>
      <button className="saved" aria-pressed={onlySaved} onClick={() => showSaved(!onlySaved)}>
        <Bookmark size={17}/> Saved ({saved.length})
      </button>
    </nav></header>
    <main>
      <section className="hero">
        <h1>Service Providers</h1>
        <p>Find the right professional for your home.</p>
        <div className="search"><Search size={21}/>
          <input aria-label="Search providers" placeholder="Search by name, service or city"
            value={query} onChange={e => setQuery(e.target.value)}/>
          {query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={18}/></button>}
        </div>
      </section>
      <div className="filters" role="group" aria-label="Category">
        {Object.entries({'': LayoutGrid, ...icons}).map(([key, Icon]) =>
          <button key={key} aria-pressed={category === key} onClick={() => setCategory(key)}>
            <Icon size={17}/>{key || 'All services'}
          </button>)}
      </div>
      {!ready ? <div className="empty" role="status">{data === null ? 'Loading providers…' :
        <>Couldn’t load providers. <button onClick={load}>Retry</button></>}</div> :
      <>
        <div className="bar">
          <h2 aria-live="polite">{onlySaved ? 'Saved providers' : 'Providers'} <small>{rows.length}</small></h2>
          <label><ArrowDownWideNarrow size={17}/>
            <select aria-label="Sort providers" value={sort} onChange={e => setSort(e.target.value)}>
              <option>Recommended</option><option>Highest rated</option><option>Lowest price</option>
            </select>
          </label>
        </div>
        <div className="grid">{rows.map(p =>
          <Provider key={p.id} p={p} saved={saved.includes(p.id)}
            toggle={() => toggle(p.id)} open={() => select(p)}/>)}</div>
        {!rows.length && <div className="empty">No matching providers. <button onClick={reset}>Show all providers</button></div>}
      </>}
      {selected && <Details p={selected} close={() => select(null)}/>}
    </main>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);

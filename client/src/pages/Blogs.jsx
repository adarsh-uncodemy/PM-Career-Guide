import { Link, useSearchParams } from 'react-router-dom';
import { useGet, useSEO } from '../api.js';

export default function Blogs() {
  const [sp] = useSearchParams();
  const q = sp.get('q') || '';
  const { d, err } = useGet('/blogs?q=' + encodeURIComponent(q));
  useSEO('Project Management Blogs – Uncodemy', 'Project management career blogs: certificate vs degree, roadmap, salary and Scrum Master.');
  return (
    <div className="wrap page">
      <div className="crumb"><Link to="/">Home</Link> &gt; Blogs</div>
      <h1 className="h1">{q ? `Search results for “${q}”` : 'Project Management Blogs'}</h1>
      {err && <div className="msgbox">{err}</div>}
      {d && d.length === 0 && <div className="msgbox">No blogs found. Try “salary” or “degree”.</div>}
      <div className="cards4 list">{(d || []).map((b) => (
        <Link to={'/blog/' + b.slug} className="bc" key={b.slug}>
          <div className={'thumb t' + b.order}>{b.emoji}</div><b>{b.title}</b><p>{b.excerpt}</p><small>{b.mins} min read</small>
        </Link>))}</div>
    </div>
  );
}

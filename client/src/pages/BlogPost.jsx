import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useGet, useSEO } from '../api.js';
import { LINKS } from '../config.js';
import EnquiryForm from '../components/EnquiryForm.jsx';

export default function BlogPost() {
  const { slug } = useParams();
  const { d: b, err } = useGet('/blogs/' + slug);
  const { d: g } = useGet('/guide');
  useSEO(b ? b.title + ' – Career Guide' : 'Blog', b?.excerpt, b?.keywords?.join(', '));
  if (err) return <div className="wrap msgbox">{err} <Link to="/blogs">Back to blogs</Link></div>;
  if (!b) return <div className="wrap msgbox">Loading...</div>;
  return (
    <div className="wrap page grid">
      <article>
        <div className="crumb"><Link to="/">Home</Link> &gt; <Link to="/blogs">Blogs</Link> &gt; {b.title}</div>
        <h1 className="h1">{b.title} – <span className="acc">Career Guide</span></h1>
        <p className="meta">By <b>{b.author}</b> · {b.mins} min read</p>
        <div className="chips">{b.keywords.map((k) => <span key={k}>{k}</span>)}</div>
        {b.body.map((p, i) => <p className="post" key={i}>{p}</p>)}
        <div className="links-box"><b>Explore related courses</b>
          <a href={LINKS.pgmp} target="_blank" rel="noreferrer">PgMP Course <ArrowRight size={14} /></a>
          <a href={LINKS.scrum} target="_blank" rel="noreferrer">Scrum Master Course <ArrowRight size={14} /></a></div>
      </article>
      <aside>{g && <EnquiryForm courses={g.enquiryCourses} />}</aside>
    </div>
  );
}

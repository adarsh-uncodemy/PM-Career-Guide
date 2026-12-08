import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import { LINKS } from '../config.js';

function Navbar() {
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const ext = { target: '_blank', rel: 'noreferrer' };
  return (
    <header className="nav"><div className="wrap nav-in">
      <Link to="/" className="logo"><span className="uc"><i>U</i><i>C</i></span>Uncodemy</Link>
      <nav className="links">
        <div className="dd"><span>Courses <ChevronDown size={14} /></span>
          <div className="ddm">
            <a href={LINKS.dm} {...ext}>Digital Marketing Course</a><a href={LINKS.seo} {...ext}>SEO Course</a>
            <a href={LINKS.pgmp} {...ext}>PgMP Course</a><a href={LINKS.scrum} {...ext}>Scrum Master Course</a>
          </div></div>
        <Link to="/blogs">Blogs</Link><Link to="/">Career Guide</Link><a href={LINKS.home} {...ext}>About Us</a>
      </nav>
      <form className="sbox" onSubmit={(e) => { e.preventDefault(); nav('/blogs?q=' + encodeURIComponent(q.trim())); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses & blogs..." />
        <button aria-label="Search"><Search size={18} /></button>
      </form>
      <Link to="/#enquiry" className="btn">Enroll Now <ArrowRight size={16} /></Link>
    </div></header>
  );
}

export default function Layout() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 150);
    return () => clearTimeout(t);
  }, [pathname, hash, key]);
  return (
    <>
      <Navbar />
      <Outlet />
      <section className="cta"><div className="wrap cta-in">
        <span className="rocket">🚀</span>
        <div><h2>Ready to Build a Successful Career in Project Management?</h2><p>Explore our courses today and take the next step towards your goals.</p></div>
        <Link to="/#enquiry" className="btn orange lg">Enroll Now <ArrowRight size={18} /></Link>
      </div></section>
    </>
  );
}
